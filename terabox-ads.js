let url = $request.url;
if (/firebaseremoteconfig|remoteconfig/i.test(url)) {
  try {
    let aleoo = JSON.parse($response.body);
    let e = aleoo.entries || {};
    let free = {
      switch_app_open_ad: "0",
      switch_cold_app_open_insert_ad: "0",
      switch_home_card_ad: "0",
      switch_timeline_card_ad: "0",
      switch_upload_list_ad: "0",
      switch_download_list_ad: "0",
      switch_storage_clean_insert_ad: "0",
      switch_storage_clean_card_ad: "0",
      switch_user_center_ad: "0",
      switch_share_link_native_ad: "0",
      switch_translist_banner_ad: "0",
      switch_upload_toast_ad: "0",
      switch_backup_toast_ad: "0",
      switch_exit_clean_result_dialog_ad: "0",
      switch_video_bonding_manual_native_ad: "0",
      switch_video_bonding_no_ad_show: "0",
      switch_novel_bottom_native_ad: "0",
      switch_recent_feeds_native_ad: "0",
      switch_blessing_native_ad: "0",
      switch_new_bless_bag_native_ad: "0",
      switch_exit_app_dialog_ad: "0",
      switch_exit_video_player_dialog_ad: "0",
      switch_download_toast_ad: "0",
      switch_homepage_ad_after_gift_box: "0",
      switch_share_link_play_video_insert_ad: "0",
      switch_whole_network_search: "0",
      na_not_show_all_ad: "true",
      ad_adx_and_h5_no_data_optimize: "true",
      ad_hot_start_time_limit_seconds: "0",
      ad_except_show_time_interval: "0",
      ad_new_user_protect_time_day: "0",
      ad_switch_image_preview: "0",
      native_ad_pool_config: "{\"ad_pool_switch\":0}",
      native_ad_pool_config_android: "{\"ad_pool_switch\":0}",
      native_ad_pool_config_android_v3: "{\"adx_pool_switch\":false,\"max_pool_switch\":false,\"v2_poll_switch\":false}",
      native_ad_pool_config_android_v4: "{\"pool_switch_v4\":false,\"duplicate_show_switch\":false,\"adx_banner_refresh_switch\":false}",
      new_native_ad_pool_config_android: "{\"native_cache_pool_size\":0}",
      extra_native_ad_swith: "{\"app_open\":0,\"front_video_paster\":0,\"middle_video_paster\":0,\"play_video_back\":0,\"play_video_save\":0,\"play_video_download\":0}",
      video_ad_type_cycle_config: "{\"front_video_paster\":[0,0,0],\"middle_video_paster\":[0,0,0],\"play_video_back\":[0,0,0],\"play_video_save\":[0,0,0],\"share_link_download\":[0,0,0]}",
      cold_app_open_ad_config: "{\"isShowNativeAd\":false,\"isShowMaxInterstitialAd\":false,\"isShowAdmobOpenAppAd\":false,\"isShowPangleOpenAppAd\":false}",
      hot_app_open_ad_config: "{\"isShowMaxInterstitialAd\":false,\"isShowPangleOpenAppAd\":false,\"isShowAdmobOpenAppAd\":false}",
      h5_interstitial_ad_config: "{\"h5_ad_switch\":false,\"h5_refresh_ad_switch\":false}",
      h5_interstitial_ad_config_ios: "{\"h5_refresh_ad_switch\":false}",
      switch_reward_download: "0",
      switch_reward_video_quality: "0",
      switch_reward_video_speed_up: "0",
      switch_reward_video_h5_sign_in: "0",
      switch_reward_video_chain_download: "0",
      na_switch_reward_ad_free_ad: "0",
      na_switch_reward_transfer_limit_ad: "0",
      na_switch_reward_video_acceleration_ad: "0",
      sentry_init_switch: "false",
      sentry_sampler_config: "{\"traces_sample_rate_default\":0,\"profiles_sample_rate_default\":0,\"sample_open\":false}",
      sentry_rate_config: "{\"init_in_application\":false,\"all_rate\":0,\"anr_open\":false,\"anr_rate\":0,\"traces_sample_rate_default\":0,\"profiles_sample_rate_default\":0,\"sample_open\":false,\"close_low_device\":true,\"attach_anr_more_info\":false}",
      mazu_sdk_enable: "0",
      mazu_sdk_log_callback_switch: "false",
      firebase_perf_config_config: "{\"sample_close\":true,\"close_low_device\":true}",
      report_token_in_application: "false",
      is_report_to_firebase: "false",
      webview_log_to_firebase: "false",
      security_fingerprint_switch: "0",
      show_recommend_video_list: "false",
      novel_entrance_switch: "0"
    };
    Object.assign(e, free);
    aleoo.entries = e;
    $done({ status: 200, body: JSON.stringify(aleoo) });
  } catch (err) {
    $done({});
  }
} else {
  $done({});
}
