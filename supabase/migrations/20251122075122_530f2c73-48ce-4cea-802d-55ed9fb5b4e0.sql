-- Allow users to view their own roles so the frontend can detect artist/admin status
CREATE POLICY "Users can view their own roles"
ON public.user_roles
FOR SELECT
USING (auth.uid() = user_id);

-- Allow assigned artists to create their own artist profile row
CREATE POLICY "Artists can create their own profile"
ON public.artists
FOR INSERT
WITH CHECK (
  has_role(auth.uid(), 'artist'::app_role)
  AND auth.uid() = user_id
);