<?php

namespace App\Helpers;

use Illuminate\Support\Facades\Storage;

class MediaHelper
{
    public static function publicUrl(?string $path): ?string
    {
        if (! $path) {
            return null;
        }

        // Avoid broken <img> tags when DB still has a path but the file was deleted.
        if (! Storage::disk('public')->exists($path)) {
            return null;
        }

        return Storage::disk('public')->url($path);
    }
}
