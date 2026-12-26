<?php
/**
 * Plugin Name: Missed-Call ROI Calculator Shortcode (AIreceptionists.cc)
 * Description: Adds the [missed_call_roi] shortcode for a zero-cookie interactive Missed-Call Revenue-Loss & AI-Receptionist ROI Calculator with 13 SMB industry presets.
 * Version: 1.0.0
 * License: MIT
 */

if (!defined('ABSPATH')) {
    exit;
}

function aireceptionists_missed_call_roi_shortcode($atts) {
    $a = shortcode_atts(array(
        'vertical' => 'hvac',
        'missed'   => '',
        'ticket'   => '',
        'close'    => '',
        'calls'    => '',
        'rows'     => '3',
        'theme'    => 'light',
        'lock'     => '',
        'source'   => sanitize_title(wp_parse_url(home_url(), PHP_URL_HOST) ?: 'wordpress'),
    ), $atts, 'missed_call_roi');

    wp_enqueue_script(
        'aireceptionists-missed-call-roi',
        'https://aireceptionists.cc/widget/missed-call-roi.js',
        array(),
        '1.0.0',
        true
    );

    $attrs = array(
        'data-aireceptionists-roi' => '',
        'data-vertical'            => esc_attr($a['vertical']),
        'data-rows'                => esc_attr($a['rows']),
        'data-theme'               => esc_attr($a['theme']),
        'data-source'              => esc_attr($a['source']),
    );
    foreach (array('missed', 'ticket', 'close', 'calls', 'lock') as $opt) {
        if ($a[$opt] !== '') {
            $attrs['data-' . $opt] = esc_attr($a[$opt]);
        }
    }

    $html_attrs = '';
    foreach ($attrs as $k => $v) {
        $html_attrs .= $v === '' ? ' ' . $k : ' ' . $k . '="' . $v . '"';
    }

    return '<div' . $html_attrs . '></div>';
}
add_shortcode('missed_call_roi', 'aireceptionists_missed_call_roi_shortcode');
