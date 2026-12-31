<?php
header('Content-Type: application/xml; charset=utf-8');
$base = 'https://' . 'hauhet.app';
$langs = ['en', 'el', 'de', 'he', 'fr', 'es'];

echo '<?xml version="1.0" encoding="UTF-8"?>' . "\n";
echo '<urlset xmlns="http://www.' . 'sitemaps.org/schemas/sitemap/0.9"' . "\n";
echo '        xmlns:xhtml="http://www.' . 'w3.org/1999/xhtml">' . "\n";

foreach ($langs as $lang) {
    $loc = ($lang === 'en') ? $base : $base . '?lang=' . $lang;
    echo "  <url>\n";
    echo "    <loc>{$loc}</loc>\n";
    echo "    <lastmod>2026-12-16</lastmod>\n";
    foreach ($langs as $alt) {
        $href = ($alt === 'en') ? $base : $base . '?lang=' . $alt;
        echo "    <xhtml:link rel=\"alternate\" hreflang=\"{$alt}\" href=\"{$href}\" />\n";
    }
    echo "    <xhtml:link rel=\"alternate\" hreflang=\"x-default\" href=\"{$base}\" />\n";
    echo "  </url>\n";
}

echo '</urlset>';
