import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://lokaesywixpmpzudpjak.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imxva2Flc3l3aXhwbXB6dWRwamFrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjEwNjE1NDIsImV4cCI6MjA3NjYzNzU0Mn0.W90UhbdCBJ-_yFNf1dYU-_i6iXWCjSsABrzX0qN9Odo';

export const supabase = createClient(supabaseUrl, supabaseKey);