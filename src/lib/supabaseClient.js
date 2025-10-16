import { createClient } from '@supabase/supabase-js';

// Read Supabase configuration from environment (create-react-app expects REACT_APP_ prefix)
// Also allow runtime override via window.__REACT_APP__ (optional pattern some apps use)
const supabaseUrl = process.env.REACT_APP_SUPABASE_URL || (window && window.__REACT_APP__ && window.__REACT_APP__.REACT_APP_SUPABASE_URL) || '';
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY || (window && window.__REACT_APP__ && window.__REACT_APP__.REACT_APP_SUPABASE_ANON_KEY) || '';

// Provide a clear error message early if required config is missing.
if (!supabaseUrl) {
	// Fail fast with actionable guidance instead of letting createClient throw a less helpful error.
	throw new Error(
		'Missing REACT_APP_SUPABASE_URL environment variable.\n' +
			'Add REACT_APP_SUPABASE_URL and REACT_APP_SUPABASE_ANON_KEY to a .env file in the project root (see env-template.txt),\n' +
			'or set them in your environment before starting the dev server. Example:\n' +
			'REACT_APP_SUPABASE_URL=https://your-project.supabase.co\n' +
			'REACT_APP_SUPABASE_ANON_KEY=your-anon-key'
	);
}

if (!supabaseAnonKey) {
	// Not strictly required for client instantiation in some setups, but most flows need it.
	// Log a warning so developers know to set it.
	// eslint-disable-next-line no-console
	console.warn('REACT_APP_SUPABASE_ANON_KEY is not set. Some Supabase requests may fail.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
