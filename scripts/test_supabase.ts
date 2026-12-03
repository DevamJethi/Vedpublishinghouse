import dotenv from 'dotenv';
import { supabase } from '../server/supabase.js';

dotenv.config();

async function testConnection() {
  console.log('Testing Supabase connection...');

  const { count, error } = await supabase
    .from('enquiries')
    .select('id', { count: 'exact', head: true });

  if (error) {
    console.error('❌ Supabase connection failed:');
    console.error(error);
    process.exit(1);
  }

  console.log('✅ Supabase connection successful!');
  console.log(`Enquiries currently in database: ${count ?? 0}`);
}

testConnection();