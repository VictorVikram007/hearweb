// supabaseClient.js
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://epkyhgnnddwwtnpzjzxf.supabase.co';
const SUPABASE_KEY = 'sb_publishable_mt1L45mzSKMPBowk4uViXQ_3ROzPOWZ';

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
