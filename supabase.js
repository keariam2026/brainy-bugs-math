
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'https://ansfhgmdqbcgadteebec.supabase.co';

// Paste your Supabase PUBLISHABLE key between the quotes
const SUPABASE_ANON_KEY = 'sb_publishable_cXqISkyct-yE6XPKeFthqA_KKBZpi_E';

export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);
