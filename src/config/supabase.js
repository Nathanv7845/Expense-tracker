import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://qodsxbzmayhmovzmohug.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFvZHN4YnptYXlobW92em1vaHVnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE4OTcxNTYsImV4cCI6MjA3NzQ3MzE1Nn0.ZF3PbVIePDVs1MWbmd660oXcF33GrdIeFiHV8f8qYtI'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

