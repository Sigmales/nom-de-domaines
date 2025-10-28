import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseKey)
```

#### 📄 `.gitignore`
```
node_modules
dist
.env
.env.local
*.log
```

#### 📄 `.env.local` (ne PAS commit)
```
VITE_SUPABASE_URL=YOUR_URL_HERE
VITE_SUPABASE_ANON_KEY=YOUR_KEY_HERE
```

#### 📄 `public/robots.txt`
```
User-agent: *
Allow: /

Sitemap: https://nom-de-domaines.vercel.app/sitemap.xml