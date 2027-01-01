let url = $request.url;
if (/firebaseremoteconfig|remoteconfig/i.test(url)) {
  try {
    let aleoo = JSON.parse($response.body);
    let e = aleoo.entries || {};
    let vip = {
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
      switch_reward_download: "0",
      switch_reward_video_quality: "0",
      switch_reward_video_speed_up: "0",
      switch_reward_video_h5_sign_in: "0",
      switch_reward_video_chain_download: "0",
      na_switch_reward_ad_free_ad: "0",
      na_switch_reward_transfer_limit_ad: "0",
      na_switch_reward_video_acceleration_ad: "0",
      video_quality_premium_config: "2160",
      video_auto_highest_quality_function_switch: "1",
      video_auto_highest_quality_function_daily_first_taste_duration: "0",
      video_auto_highest_quality_function_other_taste_duration: "0",
      upload_video_premium_switch: "1",
      vip_video_upload_size_limit: "999999",
      compress_video_parameters: "{\"video_compress_upload\":{\"compress_video_width\":3840,\"compress_video_height\":2160,\"compress_bitrate\":20000000,\"compress_min_bitrate\":1000,\"compress_frame_presecondkey\":60,\"compress_codec_type\":\"h265\",\"compress_file_type\":\"mov\"}}",
      is_can_7_days_trial: "false",
      new_user_subscribe_premium_guide: "0",
      premium_guide_ad_free_switch: "0",
      vip_pay_optimization_strategy_switch: "false",
      vip_service_dialog_ui_strategy: "0",
      share_link_unzip_enable: "1",
      na_transfer_backgrounder_switch: "false",
      na_transfer_opt_switch: "false",
      share_link_save_video_insert_ad_show_frequency: "0",
      an_sp_to_mmkv_switch: "0",
      share_link_clipboard_clear_switch: "false",
      share_link_save_video_insert_ad_show_frequency: "0",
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
      novel_entrance_switch: "0",
      resource_group_switch: "0",
      resource_group_guide_switch: "0",
      exploration_quota_switch: "false",
      ads_consent_identifiers: ""
    };
    Object.assign(e, vip);
    aleoo.entries = e;
    $done({ status: 200, body: JSON.stringify(aleoo) });
  } catch (err) {
    $done({});
  }
} else {
  $done({});
}
