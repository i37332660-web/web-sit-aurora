-- Aurora RP account profile and verification support.
-- Apply to the target Neon branch before deploying the matching auth.js.
ALTER TABLE public.users
  ADD COLUMN IF NOT EXISTS signature_data text,
  ADD COLUMN IF NOT EXISTS card_style varchar(24) NOT NULL DEFAULT 'rose';

ALTER TABLE public.email_verifications
  ADD COLUMN IF NOT EXISTS pending_email varchar(254);

ALTER TABLE public.password_resets
  ADD COLUMN IF NOT EXISTS attempts integer NOT NULL DEFAULT 0;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conname = 'password_resets_attempts_check'
      AND conrelid = 'public.password_resets'::regclass
  ) THEN
    ALTER TABLE public.password_resets
      ADD CONSTRAINT password_resets_attempts_check CHECK (attempts >= 0);
  END IF;
END $$;
