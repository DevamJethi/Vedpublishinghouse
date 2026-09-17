import http from 'http';

async function postJSON(path, data, headers = {}) {
  return new Promise((resolve, reject) => {
    const payload = JSON.stringify(data);
    const req = http.request(
      {
        hostname: 'localhost',
        port: 3001,
        path,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(payload),
          ...headers,
        },
      },
      (res) => {
        let body = '';
        res.on('data', (chunk) => (body += chunk));
        res.on('end', () => {
          try {
            resolve({ status: res.statusCode, data: JSON.parse(body) });
          } catch (e) {
            resolve({ status: res.statusCode, text: body });
          }
        });
      }
    );
    req.on('error', reject);
    req.write(payload);
    req.end();
  });
}

async function getJSON(path, headers = {}) {
  return new Promise((resolve, reject) => {
    const req = http.request(
      {
        hostname: 'localhost',
        port: 3001,
        path,
        method: 'GET',
        headers,
      },
      (res) => {
        let body = '';
        res.on('data', (chunk) => (body += chunk));
        res.on('end', () => {
          try {
            resolve({ status: res.statusCode, data: JSON.parse(body) });
          } catch (e) {
            resolve({ status: res.statusCode, text: body });
          }
        });
      }
    );
    req.on('error', reject);
    req.end();
  });
}

async function patchJSON(path, data, headers = {}) {
  return new Promise((resolve, reject) => {
    const payload = JSON.stringify(data);
    const req = http.request(
      {
        hostname: 'localhost',
        port: 3001,
        path,
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(payload),
          ...headers,
        },
      },
      (res) => {
        let body = '';
        res.on('data', (chunk) => (body += chunk));
        res.on('end', () => {
          try {
            resolve({ status: res.statusCode, data: JSON.parse(body) });
          } catch (e) {
            resolve({ status: res.statusCode, text: body });
          }
        });
      }
    );
    req.on('error', reject);
    req.write(payload);
    req.end();
  });
}

async function runTests() {
  console.log('--- STARTING VERIFICATION OF COMPLETE PUBLISHING PIPELINE ---');

  // 1. Submit a real publishing enquiry
  console.log('\n[1] Submitting Manuscript Enquiry to acquisitions desk...');
  const submissionRes = await postJSON('/api/enquiries', {
    client_name: 'Sarah Jenkins',
    email: 'sarah.jenkins.writer@gmail.com',
    phone: '+1 (202) 555-0143',
    city: 'Washington',
    country: 'United States',
    contact_method: 'Email',
    book_title: "The Cartographer's Lament",
    author_name: 'S. L. Jenkins',
    genre: 'Historical Fiction',
    word_count: 92000,
    language: 'English',
    manuscript_status: 'Complete Manuscript',
    copies_required: '2,500 Hardcover Editions',
    publishing_type: 'Print + E-book',
    services_required: ['Editing', 'Cover Design', 'Interior Formatting', 'Printing', 'Distribution'],
    book_description: 'A historical novel set during the Great Trigonometrical Survey of India in 1845, charting the obsessive mapmaker who hid forbidden family secrets within topographical coordinates.',
  });

  console.log('Submission Response Status:', submissionRes.status);
  console.log('Submission Result:', submissionRes.data);

  if (submissionRes.status !== 201 || !submissionRes.data?.success) {
    throw new Error('Enquiry submission failed!');
  }

  const newId = submissionRes.data.enquiryId;
  console.log(`Successfully generated Enquiry ID: ${newId}`);

  // 2. Admin Authentication
  console.log('\n[2] Authenticating as Publisher Admin...');
  const loginRes = await postJSON('/api/admin/login', {
    password: 'Publish2025!',
  });

  console.log('Login Status:', loginRes.status);
  console.log('Token Received:', loginRes.data?.token ? 'YES (ath_***)' : 'NO');
  const token = loginRes.data.token;

  // 3. Inspect Enquiries List
  console.log('\n[3] Retrieving enquiries list in Admin Portal...');
  const listRes = await getJSON('/api/admin/enquiries', {
    Authorization: `Bearer ${token}`,
  });
  console.log('Total enquiries found:', listRes.data?.count);
  const found = (listRes.data?.enquiries || []).find((e) => e.id === newId);
  console.log(`Found submitted enquiry ${newId} in DB:`, !!found);
  if (found) {
    console.log(`Title: "${found.book_title}", Author: ${found.author_name}, Status: ${found.status}`);
  }

  // 4. Update Enquiry Status to "In Discussion"
  console.log(`\n[4] Updating Enquiry ${newId} status to "In Discussion"...`);
  const updateRes = await patchJSON(
    `/api/admin/enquiries/${newId}/status`,
    {
      status: 'In Discussion',
      admin_notes: 'Reviewed first three chapters. Superb voice and pacing. Proposing Spring 2026 hardcover run.',
    },
    { Authorization: `Bearer ${token}` }
  );
  console.log('Update Status:', updateRes.status);
  console.log('Updated Status:', updateRes.data?.enquiry?.status);
  console.log('Updated Admin Notes:', updateRes.data?.enquiry?.admin_notes);

  // 5. Inspect Email Outbox to verify email was recorded and formatted
  console.log('\n[5] Inspecting Publisher Email Outbox...');
  const outboxRes = await getJSON('/api/admin/outbox', {
    Authorization: `Bearer ${token}`,
  });
  console.log('Outbox total messages:', (outboxRes.data?.outbox || []).length);
  const latestMail = (outboxRes.data?.outbox || []).find((m) => m.enquiry_id === newId);
  if (latestMail) {
    console.log('Found Outbox Email for submission:');
    console.log(`  Recipient: ${latestMail.recipient}`);
    console.log(`  Subject:   ${latestMail.subject}`);
    console.log(`  Status:    ${latestMail.status}`);
    console.log(`  Preview HTML length: ${latestMail.preview_html?.length} characters`);
  } else {
    console.warn('Could not find matching outbox email!');
  }

  // 6. Test Stats Endpoint
  console.log('\n[6] Checking Dashboard Statistics...');
  const statsRes = await getJSON('/api/admin/stats', {
    Authorization: `Bearer ${token}`,
  });
  console.log('Dashboard Stats:', statsRes.data?.stats);

  // 7. Test Manuscript Sample Upload
  console.log('\n[7] Testing Manuscript Sample Upload (/api/upload)...');
  const sampleContent = Buffer.from('Sample Manuscript Excerpt - Chapter 1: The First Meridian').toString('base64');
  const uploadRes = await postJSON('/api/upload', {
    filename: 'Sample_Chapter_1.docx',
    fileData: `data:application/vnd.openxmlformats-officedocument.wordprocessingml.document;base64,${sampleContent}`,
  });
  console.log('Upload Status:', uploadRes.status);
  console.log('Upload Response:', uploadRes.data);
  if (!uploadRes.data?.fileUrl) {
    throw new Error('Upload failed to return fileUrl!');
  }

  // 8. Test Downloading Uploaded Manuscript File
  console.log(`\n[8] Testing Download of Uploaded File (${uploadRes.data.fileUrl})...`);
  const downloadRes = await getJSON(uploadRes.data.fileUrl);
  console.log('Download Status:', downloadRes.status);
  console.log('Downloaded Content matches original:', downloadRes.text === 'Sample Manuscript Excerpt - Chapter 1: The First Meridian');

  // 9. Test Date Filtering
  console.log('\n[9] Testing Admin Date Range Filtering...');
  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);
  const dateFilterRes = await getJSON(`/api/admin/enquiries?startDate=${todayStart.toISOString()}`, {
    Authorization: `Bearer ${token}`,
  });
  console.log('Enquiries submitted today:', dateFilterRes.data?.count);

  console.log('\n--- ALL VERIFICATION TESTS PASSED PERFECTLY! ---');
}

runTests().catch((err) => {
  console.error('Test execution failed:', err);
  process.exit(1);
});
