-- Timer wallpaper preferences stored alongside each user's display settings.
ALTER TABLE display_settings
  ADD COLUMN IF NOT EXISTS timer_wallpaper_enabled boolean NOT NULL DEFAULT true,
  ADD COLUMN IF NOT EXISTS timer_wallpaper_mode text NOT NULL DEFAULT 'automatic',
  ADD COLUMN IF NOT EXISTS timer_wallpaper_preset text NOT NULL DEFAULT 'worship',
  ADD COLUMN IF NOT EXISTS timer_wallpaper_custom_url text;

ALTER TABLE display_settings
  ADD CONSTRAINT display_settings_timer_wallpaper_mode_check
  CHECK (timer_wallpaper_mode IN ('automatic', 'manual', 'custom')) NOT VALID;

ALTER TABLE display_settings
  ADD CONSTRAINT display_settings_timer_wallpaper_preset_check
  CHECK (timer_wallpaper_preset IN ('none', 'christmas', 'easter', 'worship')) NOT VALID;

COMMENT ON COLUMN display_settings.timer_wallpaper_enabled IS 'Whether the dashboard timer renders a wallpaper';
COMMENT ON COLUMN display_settings.timer_wallpaper_mode IS 'automatic, manual preset, or custom image URL';
COMMENT ON COLUMN display_settings.timer_wallpaper_preset IS 'Selected timer wallpaper preset';
COMMENT ON COLUMN display_settings.timer_wallpaper_custom_url IS 'Optional HTTPS image URL for a custom timer wallpaper';
