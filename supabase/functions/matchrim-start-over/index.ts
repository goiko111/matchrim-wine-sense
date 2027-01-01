import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.7.1';
import { createStartOver216, dependencies216 } from './handler.ts';

// 216: «Empezar de cero». Everything is in handler.ts, where it can be tried without a server.
serve(createStartOver216(dependencies216(createClient, name => Deno.env.get(name))));
