import { supabase } from '../server/supabase.js';

async function testInsert() {
  console.log('Testing Supabase INSERT...');

  const testRecord = {
    id: 'TEST-' + Date.now(),
    client_name: 'Test Client',
    email: 'test@example.com',
    phone: '9999999999',
    city: 'Test City',
    country: 'India',
    contact_method: 'Email',
    book_title: 'Test Book',
    author_name: 'Test Author',
    genre: 'Fiction',
    word_count: 1000,
    language: 'English',
    manuscript_status: 'Complete Manuscript',
    copies_required: '100',
    publishing_type: 'Print',
    services_required: [],
    book_description: 'This is a temporary database connection test.',
    status: 'New',
  };

  const { data, error } = await supabase
    .from('enquiries')
    .insert(testRecord)
    .select()
    .single();

  if (error) {
    console.error('❌ INSERT FAILED');
    console.error(error);
    process.exit(1);
  }

  console.log('✅ INSERT SUCCESSFUL');
  console.log(data);
}

testInsert();