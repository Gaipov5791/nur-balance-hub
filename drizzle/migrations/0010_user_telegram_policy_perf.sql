DROP POLICY "User reads own telegram link" ON public.user_telegram;
CREATE POLICY "User reads own telegram link" ON public.user_telegram
  FOR SELECT TO authenticated USING (user_id = (select auth.uid()));