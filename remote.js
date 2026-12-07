let url = $request.url;

const overlayItems = [
  {
    "section": "🎨 General",
    "items": [
      { "overlay_id": "caption:standard", "source": "local", "caption": { "type": "standard" } },
      { "overlay_id": "caption:review", "source": "local", "caption": { "type": "review" } },
      { "overlay_id": "caption:music", "source": "local", "caption": { "type": "music" } },
      { "overlay_id": "caption:location", "source": "local", "caption": { "type": "location" } },
      { "overlay_id": "caption:weather", "source": "local", "caption": { "type": "weather" } },
      { "overlay_id": "caption:time", "source": "local", "caption": { "type": "time" } },
      { "overlay_id": "caption:streak", "source": "local", "caption": { "type": "streak" } },
      { "overlay_id": "caption:star_sign", "source": "local", "caption": { "type": "star_sign" } },
      { "overlay_id": "caption:poll", "source": "local", "caption": { "type": "poll" } },
      { "overlay_id": "caption:color_palette", "source": "local", "caption": { "type": "color_palette" } },
      { "overlay_id": "caption:locket_count", "source": "local", "caption": { "type": "locket_count" } }
    ]
  },
  {
    "section": "🎀 Decorative",
    "items": [
      {
        "overlay_id": "caption:good_morning",
        "source": "remote",
        "daily_start_hour": 5,
        "daily_end_hour": 10,
        "caption": {
          "background": { "colors": ["#EF7402", "#EABF0F"] },
          "icon": { "data": "☀️", "type": "emoji" },
          "max_lines": 1,
          "text": "Good morning",
          "text_color": "#FFFFFFE5",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:goodnight",
        "source": "remote",
        "daily_start_hour": 19.5,
        "daily_end_hour": 24,
        "caption": {
          "background": { "colors": ["#370C6F", "#575CD4"] },
          "icon": { "data": "🌙", "type": "emoji" },
          "max_lines": 1,
          "text": "Goodnight",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:feeling_cute",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#F8BBD0", "#E91E63"] },
          "icon": { "data": "🌷", "type": "emoji" },
          "max_lines": 1,
          "text": "Cảm thấy dthw",
          "text_color": "#FFFFFFE5",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:doi_roi",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FF5F6D", "#FFC371"] },
          "icon": { "data": "😤", "type": "emoji" },
          "max_lines": 1,
          "text": "Dỗi rồi",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:cu_tu_tu_khoai_se_nhu",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#56AB2F", "#A8E063"] },
          "icon": { "data": "🥔", "type": "emoji" },
          "max_lines": 1,
          "text": "Cứ từ từ khoai sẽ nhừ",
          "text_color": "#000000E6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:party_time",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#5EFFF5", "#FCFF57"] },
          "icon": { "data": "🪩", "type": "emoji" },
          "max_lines": 1,
          "text": "Party Time!",
          "text_color": "#000000E6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:miss_you",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#EC0C00", "#FF493F"] },
          "icon": { "data": "🥰", "type": "emoji" },
          "max_lines": 1,
          "text": "Miss you",
          "text_color": "#FFFFFFDB",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:toi_nho_em",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FFFFFF", "#6D9EEB"] },
          "max_lines": 1,
          "text": "보고 싶어 🥺",
          "text_color": "#000000E6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:snake_vibes",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#2E7D32", "#66BB6A"] },
          "icon": { "data": "🐍", "type": "emoji" },
          "max_lines": 1,
          "text": "Snake Vibes",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:du_an_ma",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#263238", "#455A64"] },
          "icon": { "data": "👻", "type": "emoji" },
          "max_lines": 1,
          "text": "dự án ma",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      }
    ]
  },
  {
    "section": "🌸 4 Mùa",
    "items": [
      {
        "overlay_id": "caption:xin_chao_mua_xuan",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FF9A9E", "#FECFEF"] },
          "icon": { "data": "🌸", "type": "emoji" },
          "max_lines": 1,
          "text": "Mùa Xuân",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:xin_chao_mua_ha",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#00C6FF", "#0072FF"] },
          "icon": { "data": "☀️", "type": "emoji" },
          "max_lines": 1,
          "text": "Mùa Hạ",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:xin_chao_mua_thu",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#F7971E", "#FFD200"] },
          "icon": { "data": "🍂", "type": "emoji" },
          "max_lines": 1,
          "text": "Mùa Thu",
          "text_color": "#000000E6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:xin_chao_mua_dong",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#E0EAFC", "#CFDEF3"] },
          "icon": { "data": "❄️", "type": "emoji" },
          "max_lines": 1,
          "text": "Mùa Đông",
          "text_color": "#000000E6",
          "type": "static_content"
        }
      }
    ]
  },
  {
    "section": "🎉 Holiday",
    "items": [
      {
        "overlay_id": "caption:halloween_2026",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#150804", "#C8540D"] },
          "icon": { "data": "🎃", "type": "emoji" },
          "max_lines": 1,
          "text": "Halloween",
          "text_color": "#FFB182",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:christmas_eve_2026",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#2FA85F", "#176B3A"] },
          "icon": { "data": "🕯️", "type": "emoji" },
          "max_lines": 1,
          "text": "Giáng sinh an lành",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:christmas_day_2026",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#E53935", "#A81818"] },
          "icon": { "data": "🎄", "type": "emoji" },
          "max_lines": 1,
          "text": "Giáng sinh vui vẻ",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:new_years_eve_2026",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FFC64B", "#FFEDBF"] },
          "icon": { "data": "🥂", "type": "emoji" },
          "max_lines": 1,
          "text": "Chào 2027!",
          "text_color": "#643F00",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:new_years_day_2027",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#3B00EC", "#823FFF"] },
          "icon": { "data": "💫", "type": "emoji" },
          "max_lines": 1,
          "text": "Happy New Year",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:new_years_day_2027_alternate",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FF0062", "#FF783F"] },
          "max_lines": 1,
          "text": "2027",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      }
    ]
  },
  {
    "section": "🎨 Tình yêu & Thả thính 💕",
    "items": [
      {
        "overlay_id": "caption:em_nho_anhh",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FF6B81", "#FF8E9E", "#FFB3C6"] },
          "icon": { "data": "🥺", "type": "emoji" },
          "max_lines": 1,
          "text": "em nhớ anhh",
          "text_color": "#8C1938",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:nho_anh_phien",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#F0B5CB", "#F6D0DF", "#DCCAF0"] },
          "icon": { "data": "🥺", "type": "emoji" },
          "max_lines": 1,
          "text": "nhớ anh tới mức hơi phiền",
          "text_color": "#70445A",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:i_love_you",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FF8FAB", "#FFC2D1", "#FFE5EC"] },
          "icon": { "data": "💗", "type": "emoji" },
          "max_lines": 1,
          "text": "i love you",
          "text_color": "#8A304F",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:yeu_cuc_dang",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#F2B5C8", "#F8D5D9", "#F6E5D2"] },
          "icon": { "data": "🎀", "type": "emoji" },
          "max_lines": 1,
          "text": "yêu cục dàng",
          "text_color": "#754454",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:yeu_emmm",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#F2AFC6", "#F7C9D9", "#E5CFF4"] },
          "icon": { "data": "💗", "type": "emoji" },
          "max_lines": 1,
          "text": "Yeu Emmm",
          "text_color": "#70445C",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:yeu_anhhh",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#B8C9F2", "#D5DDF8", "#E8CFF0"] },
          "icon": { "data": "🫶", "type": "emoji" },
          "max_lines": 1,
          "text": "Yeu Anhhh",
          "text_color": "#414C72",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:baby_love",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FFB6C1", "#FF69B4", "#FF1493"] },
          "icon": { "data": "🧸", "type": "emoji" },
          "max_lines": 1,
          "text": "Baby Love 💖",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:muon_duoc_om",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FF9A9E", "#FECFEF"] },
          "icon": { "data": "🫂", "type": "emoji" },
          "max_lines": 1,
          "text": "Muốn được ôm",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:cho_hun_mieng",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#F3AFC7", "#F8D0D8", "#F4C9BB"] },
          "icon": { "data": "😘", "type": "emoji" },
          "max_lines": 1,
          "text": "cho hun miếng coi",
          "text_color": "#754252",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:me_anh_me_ngu",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#C4C8EF", "#DED3F4", "#EBCDE4"] },
          "icon": { "data": "💤", "type": "emoji" },
          "max_lines": 1,
          "text": "mê anh hơn mê ngủ",
          "text_color": "#4F4770",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:be_be_can_do",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FF8FAB", "#FFC2D1", "#FFE5EC"] },
          "icon": { "data": "🎀", "type": "emoji" },
          "max_lines": 1,
          "text": "em bé cần được dỗ",
          "text_color": "#812D4A",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:iu_thi_noi",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FFD166", "#FFE8A3", "#FFF3D0"] },
          "icon": { "data": "🤭", "type": "emoji" },
          "max_lines": 1,
          "text": "iu thì nói, đừng có ngại",
          "text_color": "#704510",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:iu_hong_thi_bao",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FF6B6B", "#FF9999", "#FFD1C9"] },
          "icon": { "data": "🎀", "type": "emoji" },
          "max_lines": 1,
          "text": "iu hong thì bảo",
          "text_color": "#812626",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:anh_thuong_em",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#A0C4FF", "#BDE0FE", "#DFF3FF"] },
          "icon": { "data": "🥹", "type": "emoji" },
          "max_lines": 1,
          "text": "anh có thương em thiệt hong",
          "text_color": "#23466F",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:yeu_em_nhiem_vu",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#B7E4C7", "#D8F3DC", "#F0FFF1"] },
          "icon": { "data": "🫡", "type": "emoji" },
          "max_lines": 1,
          "text": "yêu em là nhiệm vụ cả đời",
          "text_color": "#24563A",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:crush_nhin",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#CDB4DB", "#E2CFEA", "#F3E5F5"] },
          "icon": { "data": "🫠", "type": "emoji" },
          "max_lines": 1,
          "text": "crush nhìn em một cái là xong",
          "text_color": "#593B68",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:ngoai_le_cua_em",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#80CBC4", "#B2DFDB", "#E0F2F1"] },
          "icon": { "data": "🫶", "type": "emoji" },
          "max_lines": 1,
          "text": "anh là ngoại lệ của em",
          "text_color": "#205953",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:dang_ban_tuong_tu",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#1A2980", "#26D0CE"] },
          "icon": { "data": "💭", "type": "emoji" },
          "max_lines": 1,
          "text": "Đang bận tương tư",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:mac_bay_tinh_yeu",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#EE9CA7", "#FFDDE1"] },
          "icon": { "data": "💘", "type": "emoji" },
          "max_lines": 1,
          "text": "Mắc bẫy tình yêu",
          "text_color": "#000000E6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:minh_cuoi_nhau",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#F0B8CD", "#F7D4DF", "#E7C9EF"] },
          "icon": { "data": "💍", "type": "emoji" },
          "max_lines": 1,
          "text": "hông ấy mình cưới nhau đi",
          "text_color": "#70465B",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:wedding_time",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FFE4E1", "#E73C7E"] },
          "icon": { "data": "💍", "type": "emoji" },
          "max_lines": 1,
          "text": "Wedding Time!",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:dating_time",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#E91E63", "#F44336"] },
          "icon": { "data": "💕", "type": "emoji" },
          "max_lines": 1,
          "text": "Dating Time!",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:tuong_love_hoa_ra_lop",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#C9184A", "#FF4D6D", "#FFB3C6"] },
          "icon": { "data": "❤️‍🩹", "type": "emoji" },
          "max_lines": 1,
          "text": "Tưởng love hoá ra lốp",
          "text_color": "#64152F",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:cam_thay_hanh_phuc",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#EC407A", "#F8BBD0"] },
          "icon": { "data": "🇻🇳", "type": "emoji" },
          "max_lines": 1,
          "text": "Cảm thấy hạnh phúc",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:cho_anh_chut_thoi",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#F4A6B7", "#F6BFA6", "#F8D9A0"] },
          "icon": { "data": "heart.fill", "type": "sf_symbol", "color": "#E85D75" },
          "max_lines": 1,
          "text": "Chờ anh chút thôi",
          "text_color": "#593744",
          "type": "static_content"
        }
      }
    ]
  },
  {
    "section": "🎨 Gen Z & Flex 💅",
    "items": [
      {
        "overlay_id": "caption:cutie_pie",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FFDEE9", "#FFB6C1", "#FF9AA2"] },
          "icon": { "data": "🎀", "type": "emoji" },
          "max_lines": 1,
          "text": "Cutie Pie 🌸",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:hello_kitty",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FFD1DC", "#FFB7C5", "#FFC0CB"] },
          "icon": { "data": "🌸", "type": "emoji" },
          "max_lines": 1,
          "text": "Hello Kitty 🐱",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:ngoan_xinh_iu",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#F3C1D4", "#F8DDE5", "#E8CFF0"] },
          "icon": { "data": "💗", "type": "emoji" },
          "max_lines": 1,
          "text": "ngoan xinh iu của ai đây",
          "text_color": "#71465D",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:xinh_dep_tuyet_voi",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FC5C7D", "#6A82FB"] },
          "icon": { "data": "💅", "type": "emoji" },
          "max_lines": 1,
          "text": "Xinh đẹp tuyệt vời",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:hom_nay_slay",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#C5B5E8", "#DDD0F2", "#F0C9DD"] },
          "icon": { "data": "sparkles", "type": "sf_symbol", "color": "#514368" },
          "max_lines": 1,
          "text": "hôm nay cũng slay",
          "text_color": "#514368",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:xinh_gai_an_phim_1",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#F77062", "#FE5196"] },
          "icon": { "data": "💅", "type": "emoji" },
          "max_lines": 1,
          "text": "Xinh gái ấn phím 1",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:xinh_la_tai_nang",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#F0B5CA", "#F5D2DD", "#EAD1F0"] },
          "icon": { "data": "🎀", "type": "emoji" },
          "max_lines": 1,
          "text": "xinh là một loại tài năng",
          "text_color": "#70435B",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:dep_trai_co_gi_sai",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FF5722", "#FFC107"] },
          "icon": { "data": "😎", "type": "emoji" },
          "max_lines": 1,
          "text": "Đẹp trai có gì sai",
          "text_color": "#000000E6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:dep_khong_ly_do",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#E5B7CD", "#F0D0DC", "#DCCCF0"] },
          "icon": { "data": "🪞", "type": "emoji" },
          "max_lines": 1,
          "text": "đẹp không cần lý do",
          "text_color": "#67455C",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:cha_nay_tu_luyen_ghe",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FFDEE9", "#B5FFFC", "#FAD0C4", "#FFD1FF"] },
          "icon": { "data": "🪞", "type": "emoji" },
          "max_lines": 1,
          "text": "Cha này tự luyến ghê",
          "text_color": "#000000E6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:phu_tinh_khong_phu_ban",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#8E2DE2", "#4A00E0"] },
          "icon": { "data": "🕶️", "type": "emoji" },
          "max_lines": 1,
          "text": "Phụ tình không phụ bản",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:main_character",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#D6B8E8", "#E8CDEB", "#F3D2D9"] },
          "icon": { "data": "movieclapper.fill", "type": "sf_symbol", "color": "#5A4366" },
          "max_lines": 1,
          "text": "main character của cuộc đời mình",
          "text_color": "#5A4366",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:vibe_khong_phai_ai",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#80D8FF", "#A0F0E0", "#D9FFF5"] },
          "icon": { "data": "🪩", "type": "emoji" },
          "max_lines": 1,
          "text": "vibe này ko phải ai cũng có",
          "text_color": "#174C58",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:khi_chat",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FFB36B", "#FFD49B", "#FFF0C2"] },
          "icon": { "data": "😎", "type": "emoji" },
          "max_lines": 1,
          "text": "không hoàn hảo nhưng có khí chất",
          "text_color": "#713D20",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:sieu_cap_ba_khi",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#EC407A", "#F44336"] },
          "icon": { "data": "🐉", "type": "emoji" },
          "max_lines": 1,
          "text": "siêu cấp bá khí",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:bung_no",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FF6B6B", "#FF8E53", "#FFD166"] },
          "icon": { "data": "💥", "type": "emoji" },
          "max_lines": 1,
          "text": "Bùng nổ",
          "text_color": "#702B16",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:ba_khi",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#8EACCD", "#B5C8DE", "#D7C7E6"] },
          "icon": { "data": "😎", "type": "emoji" },
          "max_lines": 1,
          "text": "bá khí ngang ngược",
          "text_color": "#35475D",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:du_ba_khi_chua",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#CBB4DE", "#DFCBEA", "#F2E3F7"] },
          "icon": { "data": "👑", "type": "emoji" },
          "max_lines": 1,
          "text": "Đủ bá khí chưa?",
          "text_color": "#4C385C",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:oach_xa_lach",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#11998E", "#38EF7D"] },
          "icon": { "data": "🥬", "type": "emoji" },
          "max_lines": 1,
          "text": "oách xà lách",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:cung_cung_di",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FF7043", "#FF8A50", "#FFCA70"] },
          "icon": { "data": "🚀", "type": "emoji" },
          "max_lines": 1,
          "text": "Cũng cứng đi",
          "text_color": "#592313",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:ra_duong_ne_moi_anh",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#BCC5D6", "#D7DEEA", "#EDE8F5"] },
          "icon": { "data": "🕶️", "type": "emoji" },
          "max_lines": 1,
          "text": "Ra đường nể mỗi anh",
          "text_color": "#384358",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:nhin_la_biet_uy_tin",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#2980B9", "#2C3E50"] },
          "icon": { "data": "👌", "type": "emoji" },
          "max_lines": 1,
          "text": "Nhìn là biết uy tín",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:flex_den_hoi_tho_cuoi",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#00BFA5", "#64E8C8", "#C4FFF0"] },
          "icon": { "data": "💎", "type": "emoji" },
          "max_lines": 1,
          "text": "Flex đến hơi thở cuối",
          "text_color": "#064D43",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:tui_khong_hon_thua",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#8E2430", "#C0394B", "#F08A8E"] },
          "icon": { "data": "😎", "type": "emoji" },
          "max_lines": 1,
          "text": "tui không hơn thua, tui hơn hẳn",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:hon_hom_qua",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#B9D7D0", "#D6E6D7", "#E8DFC6"] },
          "icon": { "data": "🫶", "type": "emoji" },
          "max_lines": 1,
          "text": "tui không hơn ai, tui hơn hôm qua",
          "text_color": "#3F554E",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:khong_phai_gu",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FF6F91", "#FF9A9E", "#FFD1BA"] },
          "icon": { "data": "💅", "type": "emoji" },
          "max_lines": 1,
          "text": "không phải gu của tất cả, may quá",
          "text_color": "#70243D",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:quan_trong_lam",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#7566D9", "#9B8AFB", "#D2C8FF"] },
          "icon": { "data": "💅", "type": "emoji" },
          "max_lines": 1,
          "text": "ủa tưởng mình quan trọng lắm?",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:cai_net_ky",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#B7D96C", "#D9ED9A", "#F1F7C8"] },
          "icon": { "data": "😒", "type": "emoji" },
          "max_lines": 1,
          "text": "cái nết kỳ ghê",
          "text_color": "#35451B",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:ghet_dua_kia_ghe",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#52647A", "#7D91A8", "#BBC9D8"] },
          "icon": { "data": "😒", "type": "emoji" },
          "max_lines": 1,
          "text": "ghét đứa kia ghê 😒",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:khong_ghet_khong_ua",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FFAB40", "#FFD180", "#FFF0C2"] },
          "icon": { "data": "😒", "type": "emoji" },
          "max_lines": 1,
          "text": "không ghét, chỉ không ưa",
          "text_color": "#633B12",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:toi_song_the_day",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#202124", "#525866", "#AAB2C0"] },
          "icon": { "data": "😎", "type": "emoji" },
          "max_lines": 1,
          "text": "Tôi sống thế đấy",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:che_manh",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FF4E50", "#F9D423"] },
          "icon": { "data": "👎", "type": "emoji" },
          "max_lines": 1,
          "text": "Chê mạnh",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:chua_du_wow",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FFD1DC", "#FFB7C5", "#FFE4E1"] },
          "icon": { "data": "🎀", "type": "emoji" },
          "max_lines": 1,
          "text": "Chưa đủ wow",
          "text_color": "#6E4254",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:roi_let_luon",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FF9A9E", "#FECFEF", "#FBC2EB", "#A6C1EE"] },
          "icon": { "data": "💅", "type": "emoji" },
          "max_lines": 1,
          "text": "rồi lét luôn",
          "text_color": "#000000E6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:roi_gay_luon",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FF6EC7", "#7873F5", "#4ADEDE", "#FFE66D"] },
          "icon": { "data": "🌈", "type": "emoji" },
          "max_lines": 1,
          "text": "rồi gay luôn",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:ae_san_san",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#C5DDF1", "#C9E8E9", "#D8EAD8"] },
          "icon": { "data": "🚀", "type": "emoji" },
          "max_lines": 1,
          "text": "ae sãn sàn",
          "text_color": "#405D70",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:ae_tao_ma_cao",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#C7D5ED", "#D2D1ED", "#E0CDEB"] },
          "icon": { "data": "✈️", "type": "emoji" },
          "max_lines": 1,
          "text": "ae tao ma cao",
          "text_color": "#4F5879",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:quay_rua_fen",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#C8E1D2", "#D2E8C9", "#E3E9C5"] },
          "icon": { "data": "🎉", "type": "emoji" },
          "max_lines": 1,
          "text": "quậy rứa fen",
          "text_color": "#49664E",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:cung_fomo",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#E6C8E7", "#EBD0E5", "#EFD6D8"] },
          "icon": { "data": "👀", "type": "emoji" },
          "max_lines": 1,
          "text": "cũng fomo theo =))",
          "text_color": "#654B69",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:the_ma_lai_hay",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#D1D8EA", "#DCD6EC", "#E9D9E8"] },
          "icon": { "data": "lightbulb.fill", "type": "sf_symbol", "color": "#9295BE" },
          "max_lines": 1,
          "text": "thế mà lại hay",
          "text_color": "#545677",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:10_diem",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#F6D9A8", "#F4D1B0", "#EFD0C7"] },
          "icon": { "data": "🏆", "type": "emoji" },
          "max_lines": 1,
          "text": "10 điểm không có nhưng",
          "text_color": "#6D5436",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:co_tai_tai_lanh",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#F2C8B8", "#F0D0B1", "#E9D8B8"] },
          "icon": { "data": "crown.fill", "type": "sf_symbol", "color": "#BE8C62" },
          "max_lines": 1,
          "text": "có tài ghê, tài lanh",
          "text_color": "#6A503B",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:noi_it_lam_nhieu",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#C4DFD6", "#CDE6D5", "#E0E9C9"] },
          "icon": { "data": "target", "type": "sf_symbol", "color": "#6F9C84" },
          "max_lines": 1,
          "text": "nói ít thôi, làm nhiều lên",
          "text_color": "#426450",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:quyet_khong_mat_chuoi",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#C6E2D2", "#D1E8C9", "#E2E9BD"] },
          "icon": { "data": "flame.fill", "type": "sf_symbol", "color": "#78A77E" },
          "max_lines": 1,
          "text": "quyết k để mất chuỗi :))",
          "text_color": "#46664C",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:tru_diem_aura",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#D2C6EA", "#DCCAE9", "#EACBE0"] },
          "icon": { "data": "📉", "type": "emoji" },
          "max_lines": 1,
          "text": "trừ điểm aura",
          "text_color": "#5F4C70",
          "type": "static_content"
        }
      }
    ]
  },
  {
    "section": "🎨 Meme & Xà lơ 🤡",
    "items": [
      {
        "overlay_id": "caption:cuoi_vcl_m_oi",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#F7971E", "#FFD200", "#FFEE58"] },
          "icon": { "data": "😂", "type": "emoji" },
          "max_lines": 1,
          "text": "Cười vcl m oi",
          "text_color": "#000000E6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:cuoi_xiu",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FFEB3B", "#FF9800"] },
          "icon": { "data": "😎", "type": "emoji" },
          "max_lines": 1,
          "text": "Cười xỉu",
          "text_color": "#000000E6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:luon_vui_tuoi",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#00F2FE", "#4FACFE"] },
          "icon": { "data": "🤡", "type": "emoji" },
          "max_lines": 1,
          "text": "Luôn vui tươi",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:nau_xoi",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#B8E04A", "#D9F477", "#F5FFB8"] },
          "icon": { "data": "🙀", "type": "emoji" },
          "max_lines": 1,
          "text": "Nấu xói",
          "text_color": "#394713",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:con_vien_la_lan",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#A8C3A0", "#DCE5D1"] },
          "icon": { "data": "🍂", "type": "emoji" },
          "max_lines": 1,
          "text": "côn viên lá làn",
          "text_color": "#344536",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:gian_dang_iu_hong",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#A8E6CF", "#D4F1BE", "#FFF1B6"] },
          "icon": { "data": "🪳", "type": "emoji" },
          "max_lines": 1,
          "text": "Gián đáng iu hong",
          "text_color": "#315847",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:am_cha_hui",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#F1C0D2", "#F5D9E1", "#E7D1F2"] },
          "icon": { "data": "🎀", "type": "emoji" },
          "max_lines": 1,
          "text": "ăm chã húi, bà chã hơm",
          "text_color": "#70475C",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:hong_drama",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#8A2387", "#E94057", "#F27121"] },
          "icon": { "data": "🍿", "type": "emoji" },
          "max_lines": 1,
          "text": "Hóng drama",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:ke_chuyen_nghe_choi",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#8A2387", "#E94057"] },
          "icon": { "data": "🍿", "type": "emoji" },
          "max_lines": 1,
          "text": "Kể chuyện nghe chơi",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:drama_ai_hong",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#F0C4A8", "#F3D8B8", "#D8C6E5"] },
          "icon": { "data": "🍿", "type": "emoji" },
          "max_lines": 1,
          "text": "thân ai nấy lo, drama ai nấy hóng",
          "text_color": "#624736",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:check_var",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#11998E", "#38EF7D"] },
          "icon": { "data": "📺", "type": "emoji" },
          "max_lines": 1,
          "text": "Check VAR liền",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:co_bien_co_bien",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FF512F", "#F09819", "#FFD200"] },
          "icon": { "data": "light.beacon.max.fill", "type": "sf_symbol", "color": "#FFFFFFE6" },
          "max_lines": 1,
          "text": "Có biến có biến",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:so_ho_la_bao",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#F5B8A9", "#F6D0B2", "#E8BFCB"] },
          "icon": { "data": "🚨", "type": "emoji" },
          "max_lines": 1,
          "text": "sơ hở là báo",
          "text_color": "#713F40",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:bot_bao",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#7AA6C2", "#B0C9D9", "#DCE8EF"] },
          "icon": { "data": "🚨", "type": "emoji" },
          "max_lines": 1,
          "text": "bớt báo giùm cái",
          "text_color": "#29485D",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:ai_so_thi_di_ve",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#B71C1C", "#FF5722"] },
          "icon": { "data": "🏃", "type": "emoji" },
          "max_lines": 1,
          "text": "ai sợ thì đi về",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:chay_ngay_di",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#D31027", "#EA384D"] },
          "icon": { "data": "🏃💨", "type": "emoji" },
          "max_lines": 1,
          "text": "Chạy ngay đi",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:len_chua_khong_biet_lay_ai",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#D7CCC8", "#EFEBE9", "#F5F5F0"] },
          "icon": { "data": "🙏🥺", "type": "emoji" },
          "max_lines": 1,
          "text": "lên chùa không biết lạy ai",
          "text_color": "#5D4037",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:dam_nhau_khong",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#E53935", "#FF7043"] },
          "icon": { "data": "🥊", "type": "emoji" },
          "max_lines": 1,
          "text": "đấm nhau không",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:hao_han",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#292E49", "#8E3B46", "#E09F3E"] },
          "icon": { "data": "🗡️", "type": "emoji" },
          "max_lines": 1,
          "text": "Hảo hán",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:mong_ton_hoa_sen",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#D8B4E2", "#F8BBD0"] },
          "icon": { "data": "🪷", "type": "emoji" },
          "max_lines": 1,
          "text": "Mong tôn hoa sen thấy cảnh này",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:con_cai_nit",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#D7CCC8", "#8D6E63"] },
          "icon": { "data": "🧶", "type": "emoji" },
          "max_lines": 1,
          "text": "còn cái nịt",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:minh_la_lop",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#263238", "#455A64"] },
          "icon": { "data": "🛞", "type": "emoji" },
          "max_lines": 1,
          "text": "Mình là lốp",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:hay_ra_de_qua_a",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FFF59D", "#80DEEA"] },
          "icon": { "data": "🥺", "type": "emoji" },
          "max_lines": 1,
          "text": "Hay ra dẻ quá à!",
          "text_color": "#000000E6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:mac_co_qua_hai_oi",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FFB74D", "#F8BBD0"] },
          "icon": { "data": "😭", "type": "emoji" },
          "max_lines": 1,
          "text": "Mắc cỡ quá hai ơi",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:than_chua_ma_don",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#607D8B", "#37474F"] },
          "icon": { "data": "😔", "type": "emoji" },
          "max_lines": 1,
          "text": "Thân chưa mà dỡn",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:ai_muon",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FF6B35", "#FF9F1C", "#FFE0A3"] },
          "icon": { "data": "🤨", "type": "emoji" },
          "max_lines": 1,
          "text": "ủa rồi ai mượn?",
          "text_color": "#6B2814",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:co_ra_dai_khong",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FF4D6D", "#FF8E72", "#FFD6A5"] },
          "icon": { "data": "😭", "type": "emoji" },
          "max_lines": 1,
          "text": "có ra dại không",
          "text_color": "#6B1833",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:he_dieu_hanh_la",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#287271", "#57A99A", "#B5E5D5"] },
          "icon": { "data": "🤨", "type": "emoji" },
          "max_lines": 1,
          "text": "bạn mình nhưng hệ điều hành lạ",
          "text_color": "#153F3D",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:ai_cung_khac",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#343A40", "#59636E", "#AAB4BE"] },
          "icon": { "data": "🤡", "type": "emoji" },
          "max_lines": 1,
          "text": "ai rồi cũng khác, riêng bạn thì lạ",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:tuong_tuong",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#3977D5", "#78A9F5", "#D0E4FF"] },
          "icon": { "data": "🤡", "type": "emoji" },
          "max_lines": 1,
          "text": "tưởng gì, hóa ra tưởng tượng",
          "text_color": "#173767",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:be_hong_sai",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#F4A7C3", "#FFD1DC", "#FFF0F3"] },
          "icon": { "data": "😌", "type": "emoji" },
          "max_lines": 1,
          "text": "bé hông có sai, tại đời sai",
          "text_color": "#802D50",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:khong_vua_long",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#D5A64B", "#E8C979", "#FFF0BF"] },
          "icon": { "data": "😌", "type": "emoji" },
          "max_lines": 1,
          "text": "sống sao cho vừa lòng thiên hạ? thôi khỏi",
          "text_color": "#594015",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:boc_trung_sit_rit",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#9C27B0", "#7B1FA2"] },
          "icon": { "data": "🎁", "type": "emoji" },
          "max_lines": 1,
          "text": "Bóc trúng sít rịt",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:hen_lam_moi_xui_duoc_vay_a",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#00BCD4", "#0097A7"] },
          "icon": { "data": "😅", "type": "emoji" },
          "max_lines": 1,
          "text": "Hên lắm mới xui được vậy á",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:giam_suc_manh_con_tuong",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#4CAF50", "#00BCD4"] },
          "icon": { "data": "🎮", "type": "emoji" },
          "max_lines": 1,
          "text": "Giảm sức mạnh con tướng",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:phu_huynh_dung_xem",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FF0844", "#FFB199"] },
          "icon": { "data": "🙈", "type": "emoji" },
          "max_lines": 1,
          "text": "Phụ huynh đừng xem",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:khong_van_de_gi_luon",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#087E8B", "#39B8A5", "#B8F2E6"] },
          "icon": { "data": "👌", "type": "emoji" },
          "max_lines": 1,
          "text": "Không vấn đề gì luôn",
          "text_color": "#103F43",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:xin_vinh_biet_cu",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#232526", "#414345"] },
          "icon": { "data": "🕯️", "type": "emoji" },
          "max_lines": 1,
          "text": "Xin vĩnh biệt cụ",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:et_o_et",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#F3C4C4", "#F1C9B9", "#EED9B9"] },
          "icon": { "data": "sos.circle.fill", "type": "sf_symbol", "color": "#C77D78" },
          "max_lines": 1,
          "text": "ét ô ét",
          "text_color": "#704B48",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:nao_khong_treu_ban",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#C9DCEB", "#D1E5E7", "#DDE9D8"] },
          "icon": { "data": "hand.raised.fill", "type": "sf_symbol", "color": "#719BAA" },
          "max_lines": 1,
          "text": "nào không trêu bạn",
          "text_color": "#47616B",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:than_chua_ma_gion",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#D5D1C4", "#DFD8C8", "#E9DDC9"] },
          "icon": { "data": "hand.raised.slash.fill", "type": "sf_symbol", "color": "#A18E72" },
          "max_lines": 1,
          "text": "thân chưa mà giỡn 🤨",
          "text_color": "#5F5646",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:an_noi_xa_lo",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#E8C6C6", "#EACBC1", "#EBD8C7"] },
          "icon": { "data": "🤡", "type": "emoji" },
          "max_lines": 1,
          "text": "ăn nói xà lơ 🤡",
          "text_color": "#684B4B",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:tuong_ai_cung_co",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#F2D2B7", "#EED1C8", "#E8D2DF"] },
          "icon": { "data": "💅", "type": "emoji" },
          "max_lines": 1,
          "text": "tôi tưởng ai cũng có chứ taa 💅",
          "text_color": "#6B5148",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:ve_ke_kh_ai_tin",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#E7C9DF", "#E9CDE8", "#D9D0EF"] },
          "icon": { "data": "🤫", "type": "emoji" },
          "max_lines": 1,
          "text": "về kể kh ai tin :))",
          "text_color": "#644C68",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:mac_co_qua",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#F4BDD0", "#EEC5DD", "#E2C8ED"] },
          "icon": { "data": "🥹", "type": "emoji" },
          "max_lines": 1,
          "text": "mắc cỡ quá m ơi :))",
          "text_color": "#694A67",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:ilove_lapxuong",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#F3C4B9", "#F1C9C1", "#EBCFD0"] },
          "icon": { "data": "heart.fill", "type": "sf_symbol", "color": "#D66F78" },
          "max_lines": 1,
          "text": "i love lạp xưởng ❤️❤️❤️",
          "text_color": "#70474B",
          "type": "static_content"
        }
      }
    ]
  },
  {
    "section": "🎨 Tâm trạng & Bất ổn 🫠",
    "items": [
      {
        "overlay_id": "caption:bat_on_that_su",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#636363", "#A2AB58"] },
          "icon": { "data": "🫠", "type": "emoji" },
          "max_lines": 1,
          "text": "Bất ổn thật sự",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:nay_la_het_cuu",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#607D8B", "#455A64"] },
          "icon": { "data": "bolt.badge.xmark", "type": "sf_symbol", "color": "#FFFFFFE6" },
          "max_lines": 1,
          "text": "Này là hết cứu",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:het_cuu_thiet",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#B8C9E8", "#D5D5F0", "#E9CDE0"] },
          "icon": { "data": "🫠", "type": "emoji" },
          "max_lines": 1,
          "text": "hết cứu thiệt chứ",
          "text_color": "#454660",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:toi_cong_chuyen",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#F2B5A7", "#F6D1B5", "#E9C2D5"] },
          "icon": { "data": "💀", "type": "emoji" },
          "max_lines": 1,
          "text": "tới công chuyện nữa rồi",
          "text_color": "#634044",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:toang_that_roi",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#F44336", "#B71C1C"] },
          "icon": { "data": "🐉", "type": "emoji" },
          "max_lines": 1,
          "text": "Toang thật rồi",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:toi_roi_toi_roi",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#F7253E", "#FF6B35", "#FFC857"] },
          "icon": { "data": "❗", "type": "emoji" },
          "max_lines": 1,
          "text": "Tới rồi tới rồi",
          "text_color": "#58151B",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:goi_xong_lun",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#F3B6AF", "#F6D2C2", "#EAC8D9"] },
          "icon": { "data": "😭", "type": "emoji" },
          "max_lines": 1,
          "text": "gòi xong lun á",
          "text_color": "#6A4549",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:xiu_ngang",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#C0B7E5", "#D8D0F0", "#EACDE2"] },
          "icon": { "data": "💀", "type": "emoji" },
          "max_lines": 1,
          "text": "xĩu ngang xĩu dọc",
          "text_color": "#504567",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:guc_nga",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#3A1C71", "#D76D77"] },
          "icon": { "data": "📉", "type": "emoji" },
          "max_lines": 1,
          "text": "Gục ngã",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:bat_luc",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#2C3E50", "#3498DB"] },
          "icon": { "data": "🏳️", "type": "emoji" },
          "max_lines": 1,
          "text": "Bất lực",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:rot_nuoc_mat",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#1CB5E0", "#000046"] },
          "icon": { "data": "😭", "type": "emoji" },
          "max_lines": 1,
          "text": "Rớt nước mắt",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:tien_dinh",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FF9A8B", "#FF6A88"] },
          "icon": { "data": "🌪️", "type": "emoji" },
          "max_lines": 1,
          "text": "Tiền đình",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:nao_bao_tri",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#B8E0D2", "#D8EAD8", "#C9D9F0"] },
          "icon": { "data": "🧠", "type": "emoji" },
          "max_lines": 1,
          "text": "não đang bảo trì",
          "text_color": "#35564F",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:overthinking_vai_chuong",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#2C3E50", "#4CA1AF"] },
          "icon": { "data": "🤯", "type": "emoji" },
          "max_lines": 1,
          "text": "Overthinking vai chưởng",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:tram_cam_nhe",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#1F1C2C", "#928DAB"] },
          "icon": { "data": "🫠", "type": "emoji" },
          "max_lines": 1,
          "text": "Trầm cảm nhẹ",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:khong_cam_xuc",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#434343", "#000000"] },
          "icon": { "data": "🗿", "type": "emoji" },
          "max_lines": 1,
          "text": "Không cảm xúc",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:mieng_cuoi_long_khong",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#526A82", "#8CA6B8", "#D5E3E8"] },
          "icon": { "data": "🙂", "type": "emoji" },
          "max_lines": 1,
          "text": "miệng cười nhưng lòng thì không",
          "text_color": "#233746",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:hom_nay_toi_buon",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#141E30", "#243B55"] },
          "icon": { "data": "🥀", "type": "emoji" },
          "max_lines": 1,
          "text": "hôm nay tôi buồn",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:dem_nay_noi_buon",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#283B66", "#526C9E", "#A9C1D9"] },
          "icon": { "data": "🌙", "type": "emoji" },
          "max_lines": 1,
          "text": "đêm nay ai ôm nỗi buồn",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:em_on_ap_luc",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FFB26B", "#FFD08A", "#FFF0B5"] },
          "icon": { "data": "🥲", "type": "emoji" },
          "max_lines": 1,
          "text": "em ổn, ổn áp lực",
          "text_color": "#70401F",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:mot_minh",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#AEB8D1", "#C7C7DF", "#DED0E0"] },
          "icon": { "data": "🫂", "type": "emoji" },
          "max_lines": 1,
          "text": "thôi thì mình lại một mình",
          "text_color": "#45475F",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:nan_nhan",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#F3C7D9", "#F6D9D0", "#E5CFF0"] },
          "icon": { "data": "🥹", "type": "emoji" },
          "max_lines": 1,
          "text": "tui là nạn nhân",
          "text_color": "#70495D",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:ai_cuu_tui",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#F0B6B6", "#F5D0C3", "#E8C6DE"] },
          "icon": { "data": "sos", "type": "sf_symbol", "color": "#6A4248" },
          "max_lines": 1,
          "text": "òi ai cứu tui",
          "text_color": "#6A4248",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:song_gio_phu_doi_trai",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#3A1C71", "#D76D77"] },
          "icon": { "data": "🌪️", "type": "emoji" },
          "max_lines": 1,
          "text": "Sóng gió phủ đời trai",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:thuong_nguoi_khong_thuong",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#C8A6C4", "#D9B9D0", "#E7C8D6"] },
          "icon": { "data": "💔", "type": "emoji" },
          "max_lines": 1,
          "text": "thương người không thương mình",
          "text_color": "#5D3F59",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:tu_da_tinh",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#52658F", "#9A8FBF", "#F2B6B8"] },
          "icon": { "data": "🫠", "type": "emoji" },
          "max_lines": 1,
          "text": "lại tự mình đa tình",
          "text_color": "#373653",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:khong_du_tot",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#AFC6D8", "#C8D5E2", "#E0D1DE"] },
          "icon": { "data": "cloud.sun.rain.fill", "type": "sf_symbol", "color": "#455467" },
          "max_lines": 1,
          "text": "chắc tại mình không đủ tốt",
          "text_color": "#455467",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:hy_vong_that_vong",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#8E354A", "#C45D69", "#F0B6A8"] },
          "icon": { "data": "🥀", "type": "emoji" },
          "max_lines": 1,
          "text": "một chút hy vọng, một đống thất vọng",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:het_duyen_het_thuong",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#334E68", "#627D98", "#BCCCDC"] },
          "icon": { "data": "💭", "type": "emoji" },
          "max_lines": 1,
          "text": "hết duyên hay hết thương?",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:nguoi_vui_nho",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#455A64", "#78909C", "#CFD8DC"] },
          "icon": { "data": "🩶", "type": "emoji" },
          "max_lines": 1,
          "text": "người vui có nhớ người buồn không",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:da_xem_chua_rep",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#2979FF", "#64B5F6", "#BBDEFB"] },
          "icon": { "data": "📱", "type": "emoji" },
          "max_lines": 1,
          "text": "đã xem, chưa rep, đã đau",
          "text_color": "#15345C",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:dung_im_lang",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FF8FA3", "#FFB3C6", "#FFE0E9"] },
          "icon": { "data": "🥺", "type": "emoji" },
          "max_lines": 1,
          "text": "đừng im lặng với em mà",
          "text_color": "#812D49",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:nho_thi_nho",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#E5A642", "#F4CB78", "#FFF0C2"] },
          "icon": { "data": "🙂", "type": "emoji" },
          "max_lines": 1,
          "text": "nhớ thì nhớ, quay lại thì thôi",
          "text_color": "#633F13",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:em_hong_doi",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#65A30D", "#A3C957", "#E2F0B0"] },
          "icon": { "data": "🥲", "type": "emoji" },
          "max_lines": 1,
          "text": "em hong có dỗi, em chỉ buồn",
          "text_color": "#2F4712",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:doi_roi",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FF5F6D", "#FFC371"] },
          "icon": { "data": "😤", "type": "emoji" },
          "max_lines": 1,
          "text": "Dỗi rồi",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:dung_choc_be",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#F1BDD0", "#F8DCE5", "#E8D1F2"] },
          "icon": { "data": "🥺", "type": "emoji" },
          "max_lines": 1,
          "text": "thui mừ đừng có chọc bé",
          "text_color": "#70475D",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:dung_lam_be_quao",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FF8A5B", "#FFB36B", "#FFE3A3"] },
          "icon": { "data": "😾", "type": "emoji" },
          "max_lines": 1,
          "text": "đừng có làm bé quạo",
          "text_color": "#71351F",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:xin_lui_duoc_chua",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#F6D365", "#FDA085"] },
          "icon": { "data": "🥺", "type": "emoji" },
          "max_lines": 1,
          "text": "Xin lũi được chưa",
          "text_color": "#000000",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:biet_roi_kho",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FF7A59", "#FFAD73", "#FFE0A3"] },
          "icon": { "data": "🥲", "type": "emoji" },
          "max_lines": 1,
          "text": "bíc gòi khổ lém",
          "text_color": "#71351F",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:hong_be_oi",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#58C9A5", "#A4E6C8", "#E0F7D9"] },
          "icon": { "data": "🥹", "type": "emoji" },
          "max_lines": 1,
          "text": "hong bé ơi",
          "text_color": "#205844",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:khum_biet_nua",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#5367C5", "#8F9FE8", "#D5D8FF"] },
          "icon": { "data": "🫠", "type": "emoji" },
          "max_lines": 1,
          "text": "khum có bíc nữa",
          "text_color": "#29346F",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:cai_deo_ma",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FF6B6B", "#FF8E53", "#FFD166"] },
          "icon": { "data": "🤬", "type": "emoji" },
          "max_lines": 1,
          "text": "cái đéo má ??",
          "text_color": "#542323",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:cai_gi_vay_troi",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FF512F", "#FF8C42", "#FFD166"] },
          "icon": { "data": "❗", "type": "emoji" },
          "max_lines": 1,
          "text": "Cái gì vậy trời",
          "text_color": "#672016",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:khong_the_tin_noi",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#3867FF", "#725CFF", "#B9A5FF"] },
          "icon": { "data": "❓", "type": "emoji" },
          "max_lines": 1,
          "text": "Không thể tin nổi",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:vl_m_oi",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#20212D", "#51566D", "#A8B4C9"] },
          "icon": { "data": "😳", "type": "emoji" },
          "max_lines": 1,
          "text": "vl m ơi?",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:ua_alo",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FFB347", "#FFD166", "#FFF0A8"] },
          "icon": { "data": "questionmark", "type": "sf_symbol", "color": "#654018" },
          "max_lines": 1,
          "text": "Ủa alo",
          "text_color": "#654018",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:alo_gi_da",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#00A896", "#55CDB5", "#B8F0D8"] },
          "icon": { "data": "😭", "type": "emoji" },
          "max_lines": 1,
          "text": "Ủa alo, gì dạ?",
          "text_color": "#104B45",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:ho",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#E63946", "#F07167", "#FFB4A2"] },
          "icon": { "data": "🤨", "type": "emoji" },
          "max_lines": 1,
          "text": "hỏ?",
          "text_color": "#681D2A",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:lai_phai_lo",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#70C1B3", "#B7E4A8", "#F9F7A8"] },
          "icon": { "data": "🫠", "type": "emoji" },
          "max_lines": 1,
          "text": "lại phải lọ",
          "text_color": "#294B42",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:noi_chuyen_met",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#6D597A", "#9A789D", "#D5B8D2"] },
          "icon": { "data": "🫠", "type": "emoji" },
          "max_lines": 1,
          "text": "nói chuyện nghe mắc mệt",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:het_noi_noi",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#52734D", "#86A873", "#D5E6A8"] },
          "icon": { "data": "🙄", "type": "emoji" },
          "max_lines": 1,
          "text": "đúng là hết nói nổi",
          "text_color": "#263D27",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:chan_bo_may_di",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#6A0572", "#AB1745", "#FF7B54"] },
          "icon": { "data": "🙄", "type": "emoji" },
          "max_lines": 1,
          "text": "Chan bố mày đi",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:tuyet_doi_khong_nghe",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FF416C", "#FF4B2B"] },
          "icon": { "data": "🙉", "type": "emoji" },
          "max_lines": 1,
          "text": "Tuyệt đối không nghe",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:khong_thay_khong_nghe",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#C4D9CB", "#E5E6D0", "#F3D9C5"] },
          "icon": { "data": "🙈", "type": "emoji" },
          "max_lines": 1,
          "text": "không biết, không thấy, không nghe",
          "text_color": "#425348",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:noi_it_lo",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#145A64", "#398A8C", "#B8E0D2"] },
          "icon": { "data": "🤫", "type": "emoji" },
          "max_lines": 1,
          "text": "nói ít thôi, lộ hết bây giờ",
          "text_color": "#12383D",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:nguoi_im_lang_gap_nguoi_hay_noi",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#232526", "#414345", "#6C7A89", "#B0BEC5"] },
          "icon": { "data": "🤐", "type": "emoji" },
          "max_lines": 1,
          "text": "Người im lặng gặp người hay nói",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:noi_het_bi_mat_thi_co_yeu_hong",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#D8B4E2", "#EAC7D8", "#C4D7F2"] },
          "icon": { "data": "🤫", "type": "emoji" },
          "max_lines": 1,
          "text": "Nói hết bí mật thì có yêu hong",
          "text_color": "#55415F",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:eh_nha_ma",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#F6C5B9", "#F2BFC8", "#E9C6DB"] },
          "icon": { "data": "exclamationmark.bubble.fill", "type": "sf_symbol", "color": "#C47C89" },
          "max_lines": 1,
          "text": "ê nha má",
          "text_color": "#70454D",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:e_question",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#C8DDEB", "#D4E3EB", "#E2DCE9"] },
          "icon": { "data": "questionmark.circle.fill", "type": "sf_symbol", "color": "#789CB5" },
          "max_lines": 1,
          "text": "ê ????",
          "text_color": "#4B5E70",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:chiu_luon_a",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#D3D0E8", "#DCD2E9", "#E8D9E6"] },
          "icon": { "data": "🤷", "type": "emoji" },
          "max_lines": 1,
          "text": "chịu luôn á",
          "text_color": "#5B5472",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:dien_dau",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#D2C8E8", "#DEC9E4", "#EBCBD8"] },
          "icon": { "data": "brain.head.profile", "type": "sf_symbol", "color": "#A07DAD" },
          "max_lines": 1,
          "text": "điên đầu quá đi mất",
          "text_color": "#624C6B",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:mac_met",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#D8C8E8", "#E2CBE6", "#EBCFDF"] },
          "icon": { "data": "battery.0percent", "type": "sf_symbol", "color": "#A183B3" },
          "max_lines": 1,
          "text": "mắc mệt quá m ơi",
          "text_color": "#604D6C",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:y_la_met",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#C7DCE8", "#D2E2E8", "#E0E5E3"] },
          "icon": { "data": "cloud.fill", "type": "sf_symbol", "color": "#7D9EAB" },
          "max_lines": 1,
          "text": "ý là mệt á 🥲",
          "text_color": "#4B626B",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:lai_mot_minh",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#C9CEE3", "#D5D0E8", "#E2D7E8"] },
          "icon": { "data": "🥲", "type": "emoji" },
          "max_lines": 1,
          "text": "lại một mình nầy",
          "text_color": "#51546E",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:alone",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#C9CDE2", "#D5CDE5", "#E3D2E4"] },
          "icon": { "data": "🌙", "type": "emoji" },
          "max_lines": 1,
          "text": "alone 😭",
          "text_color": "#505571",
          "type": "static_content"
        }
      }
    ]
  },
  {
    "section": "🎨 Deadline, Học hành & Tiền 💸",
    "items": [
      {
        "overlay_id": "caption:deadline_ruot",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#ED213A", "#93291E"] },
          "icon": { "data": "🔥", "type": "emoji" },
          "max_lines": 1,
          "text": "Deadline dí tụt quần",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:doi_tru_deadline",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#F0D1A4", "#F5E2BD", "#D5D9EF"] },
          "icon": { "data": "📚", "type": "emoji" },
          "max_lines": 1,
          "text": "đời cho gì nhận nấy, trừ deadline",
          "text_color": "#5B4A35",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:di_lam_vi_dam_me",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FDC830", "#F37335"] },
          "icon": { "data": "🤡", "type": "emoji" },
          "max_lines": 1,
          "text": "Đi làm vì đam mê",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:ca_o_ran_doc",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#0F2027", "#1B5E20", "#66BB6A"] },
          "icon": { "data": "🐍", "type": "emoji" },
          "max_lines": 1,
          "text": "Cả ổ rắn độc",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:nghien_cuu_khoa_hoc",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#0F2027", "#2C5364"] },
          "icon": { "data": "☕", "type": "emoji" },
          "max_lines": 1,
          "text": "Cần nạp cafein gấp",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:tien_dau_ma_tieu",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#11998E", "#38EF7D"] },
          "icon": { "data": "💸", "type": "emoji" },
          "max_lines": 1,
          "text": "Tiền đâu mà tiêu",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:luc_nao_co_tien_thi_moi_di_a",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#0F2027", "#203A43", "#2C5364"] },
          "icon": { "data": "💸", "type": "emoji" },
          "max_lines": 1,
          "text": "Lúc nào có tiền thì mới đi á",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:doc_so_tai_khoan",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#1E90FF", "#00D4FF"] },
          "icon": { "data": "💳", "type": "emoji" },
          "max_lines": 1,
          "text": "đọc số tài khoản",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:co_tien_lam_phien_thien_ha",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#BFA06A", "#E8D5AD", "#F6EBDD"] },
          "icon": { "data": "💰", "type": "emoji" },
          "max_lines": 1,
          "text": "Có tiền làm phiền thiên hạ",
          "text_color": "#493824",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:co_tien_noi_tiep",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#075E54", "#16A085", "#B7E4C7"] },
          "icon": { "data": "💸", "type": "emoji" },
          "max_lines": 1,
          "text": "có tiền thì nói chuyện tiếp",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:doc_lap_tai_chinh",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#B8C8B3", "#D9DFC5", "#EAD9B7"] },
          "icon": { "data": "💰", "type": "emoji" },
          "max_lines": 1,
          "text": "độc lập tài chính, độc thân tình cảm",
          "text_color": "#405340",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:cu_tu_tu_khoai_se_nhu",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#56AB2F", "#A8E063"] },
          "icon": { "data": "🥔", "type": "emoji" },
          "max_lines": 1,
          "text": "Cứ từ từ khoai sẽ nhừ",
          "text_color": "#000000E6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:kiem_tra_nhan_pham",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#654EA3", "#EAAFC8"] },
          "icon": { "data": "🎲", "type": "emoji" },
          "max_lines": 1,
          "text": "Kiểm tra nhân phẩm",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:gac_buon_ngu",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#C9D5EE", "#D8D5F0", "#E9D9EF"] },
          "icon": { "data": "moon.zzz.fill", "type": "sf_symbol", "color": "#7888BD" },
          "max_lines": 1,
          "text": "gấc buồn ngủ",
          "text_color": "#424B70",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:luoi_hoc_quaa",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#D4C6F0", "#E2CBEF", "#F0D5E8"] },
          "icon": { "data": "📚", "type": "emoji" },
          "max_lines": 1,
          "text": "lười học quáa",
          "text_color": "#59476F",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:deadline_di",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#F1C6B8", "#EDCDB4", "#E7D8B8"] },
          "icon": { "data": "figure.run", "type": "sf_symbol", "color": "#C18A6E" },
          "max_lines": 1,
          "text": "+1 máy bị deadline dí 🏃🏾‍♂️💨",
          "text_color": "#694F40",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:chay_vi",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#F2C4B6", "#EFC8B1", "#E9D2B8"] },
          "icon": { "data": "💸", "type": "emoji" },
          "max_lines": 1,
          "text": "cháy ví",
          "text_color": "#6B4B3E",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:het_tien_vi_cai_nay",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#F4C6B4", "#EFC2B5", "#E6C8C9"] },
          "icon": { "data": "wallet.bifold.fill", "type": "sf_symbol", "color": "#C17F72" },
          "max_lines": 1,
          "text": "hết tiền vì cái này =))",
          "text_color": "#704C47",
          "type": "static_content"
        }
      }
    ]
  },
  {
    "section": "🎨 Daily & Đời thường ☕",
    "items": [
      {
        "overlay_id": "caption:ngay_moi_vui_ve",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FFB703", "#FFD166", "#FFF0A8"] },
          "icon": { "data": "☀️", "type": "emoji" },
          "max_lines": 1,
          "text": "Ngày mới vui vẻ",
          "text_color": "#69420A",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:coffee_time",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#4E342E", "#8D6E63"] },
          "icon": { "data": "☕", "type": "emoji" },
          "max_lines": 1,
          "text": "Coffee Time!",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:matcha_latte",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#C8E6C9", "#A5D6A7", "#81C784"] },
          "icon": { "data": "🍃", "type": "emoji" },
          "max_lines": 1,
          "text": "Matcha Latte 🍵",
          "text_color": "#1B5E20E6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:mixue_time",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FFF9C4", "#F8BBD0"] },
          "icon": { "data": "🍦", "type": "emoji" },
          "max_lines": 1,
          "text": "Mixue Time!",
          "text_color": "#000000E6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:tien_mua_tra_sua",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#D7B77D", "#EAD6AA", "#F5E7CC"] },
          "icon": { "data": "🧋", "type": "emoji" },
          "max_lines": 1,
          "text": "tiền không mua được tất cả, nhưng mua được trà sữa",
          "text_color": "#5D472B",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:an_com_chua",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FF9800", "#F57C00"] },
          "icon": { "data": "🍽️", "type": "emoji" },
          "max_lines": 1,
          "text": "Ăn cơm chưa?",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:dinner_time",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FFCCBC", "#FF8A80"] },
          "icon": { "data": "🍽️", "type": "emoji" },
          "max_lines": 1,
          "text": "Dinner Time!",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:di_choi_khong",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#E91E63", "#C2185B"] },
          "icon": { "data": "✈️", "type": "emoji" },
          "max_lines": 1,
          "text": "Đi chơi không?",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:tuyet_voi_uong_nao",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#F0C58E", "#F5D9A9", "#EBC6B8"] },
          "icon": { "data": "🥂", "type": "emoji" },
          "max_lines": 1,
          "text": "tuyệt vời, uống nào!",
          "text_color": "#65462D",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:shopping_time",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#B3E5FC", "#FFFFFF"] },
          "icon": { "data": "🛍️", "type": "emoji" },
          "max_lines": 1,
          "text": "Shopping Time!",
          "text_color": "#000000E6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:cinema_time",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#1A237E", "#455A64"] },
          "icon": { "data": "🎬", "type": "emoji" },
          "max_lines": 1,
          "text": "Cinema Time!",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:tuyet_doi_dien_anh",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#455A64", "#263238"] },
          "icon": { "data": "📷", "type": "emoji" },
          "max_lines": 1,
          "text": "Tuyệt đối điện ảnh",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:qua_la_dien_anh",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#26A69A", "#00897B"] },
          "icon": { "data": "📷", "type": "emoji" },
          "max_lines": 1,
          "text": "Quá là điện ảnh",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:locket_time",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#ECEFF1", "#B3E5FC"] },
          "icon": { "data": "📷", "type": "emoji" },
          "max_lines": 1,
          "text": "Locket Time!",
          "text_color": "#000000E6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:chilling_time",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#E1BEE7", "#F8BBD0"] },
          "icon": { "data": "🌴", "type": "emoji" },
          "max_lines": 1,
          "text": "Chilling Time!",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:graduation_day",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#1A237E", "#283593"] },
          "icon": { "data": "🎓", "type": "emoji" },
          "max_lines": 1,
          "text": "Happy Graduation Day!",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:bien_oiiii",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#56CFE1", "#72EFDD", "#B8F3FF"] },
          "icon": { "data": "🌊", "type": "emoji" },
          "max_lines": 1,
          "text": "Biển ơiiii",
          "text_color": "#124559",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:hoi_chieu_troi_mua",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#546E7A", "#263238"] },
          "icon": { "data": "🌧️", "type": "emoji" },
          "max_lines": 1,
          "text": "Hồi chiều trời mưa...",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:rainy_day",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#6D4C41", "#8D6E63", "#BCAAA4"] },
          "icon": { "data": "☕", "type": "emoji" },
          "max_lines": 1,
          "text": "Rainy Day ☕🌧️",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:cam_lanh",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#2193B0", "#6DD5ED"] },
          "icon": { "data": "🤧", "type": "emoji" },
          "max_lines": 1,
          "text": "Cảm lạnh",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:bau_troi_da_ly_huong",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#B8A1D9", "#D8C6E8", "#A9B8E8"] },
          "icon": { "data": "cloud.moon.fill", "type": "sf_symbol", "color": "#FFFFFF" },
          "max_lines": 1,
          "text": "nhìn bầu trời màu dạ lý hương",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:night_vibes",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#B993D6", "#8CA6DB", "#C9B1FF"] },
          "icon": { "data": "🪐", "type": "emoji" },
          "max_lines": 1,
          "text": "Night Vibes 🌌",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:2am_thoughts",
        "source": "remote",
        "daily_start_hour": 1,
        "daily_end_hour": 3,
        "caption": {
          "background": { "colors": ["#0F2027", "#203A43", "#2C5364"] },
          "icon": { "data": "cloud.bolt.fill", "type": "sf_symbol", "color": "#FFFFFFE6" },
          "max_lines": 1,
          "text": "2:00 AM Thoughts 🌙",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:ngu_ngon",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#3F51B5", "#1A237E"] },
          "icon": { "data": "moon.zzz.fill", "type": "sf_symbol", "color": "#FFFFFFE6" },
          "max_lines": 1,
          "text": "Ngủ ngon",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:sweet_dream",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#A1C4FD", "#C2E9FB", "#E0F7FA"] },
          "icon": { "data": "☁️", "type": "emoji" },
          "max_lines": 1,
          "text": "Sweet Dream 🧊",
          "text_color": "#1A237EE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:nhiem_vu_di_ngu",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#172554", "#334EAC", "#91A7FF"] },
          "icon": { "data": "🫡", "type": "emoji" },
          "max_lines": 1,
          "text": "nhiệm vụ hệ thống: đi ngủ",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:da_den_luc_tat_nguon",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#283593", "#5C6BC0", "#B3C5FF"] },
          "icon": { "data": "😴", "type": "emoji" },
          "max_lines": 1,
          "text": "đã đến lúc tắt nguồn",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:nao_nghi_lam_tay_van_online",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FF6B35", "#FF9F1C", "#FFE0A3"] },
          "icon": { "data": "🤡", "type": "emoji" },
          "max_lines": 1,
          "text": "não nghỉ làm, tay vẫn online",
          "text_color": "#672812",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:buon_ngu_chua_chiu_ngu",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#7B2CBF", "#B185DB", "#E0C3FC"] },
          "icon": { "data": "🫠", "type": "emoji" },
          "max_lines": 1,
          "text": "buồn ngủ nhưng chưa chịu ngủ",
          "text_color": "#39204F",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:pin_nguoi_dung_con_1",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#D62828", "#F77F00", "#FCBF49"] },
          "icon": { "data": "🚨", "type": "emoji" },
          "max_lines": 1,
          "text": "cảnh báo: pin người dùng còn 1%",
          "text_color": "#651515",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:nhiem_vu_hom_nay_nam_im",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#168AAD", "#52B69A", "#D9ED92"] },
          "icon": { "data": "🛌", "type": "emoji" },
          "max_lines": 1,
          "text": "nhiệm vụ hôm nay: nằm im",
          "text_color": "#17483F",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:mai_tinh_nay_ngu",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#343A40", "#6C757D", "#ADB5BD"] },
          "icon": { "data": "💀", "type": "emoji" },
          "max_lines": 1,
          "text": "mai tính, nay ngủ",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:offline_de_hoi_sinh",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#006D77", "#83C5BE", "#EDF6F9"] },
          "icon": { "data": "💤", "type": "emoji" },
          "max_lines": 1,
          "text": "offline để hồi sinh",
          "text_color": "#164E52",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:xin_moii",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#F6B6C8", "#EBC6E8", "#D8C8F4"] },
          "icon": { "data": "👋", "type": "emoji" },
          "max_lines": 1,
          "text": "xin mờii",
          "text_color": "#633F59",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:helo_ca_nha_iu",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#F4C3D5", "#EBC6E8", "#D8D1F2"] },
          "icon": { "data": "💗", "type": "emoji" },
          "max_lines": 1,
          "text": "hé lô cả nhà iu",
          "text_color": "#694A68",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:ca_nha_thay_em_cute",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#F4C5D9", "#F5D2C8", "#F7DFCA"] },
          "icon": { "data": "face.smiling.fill", "type": "sf_symbol", "color": "#C77F9B" },
          "max_lines": 1,
          "text": "cả nhà thấy em cute hong ạ",
          "text_color": "#704B59",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:com_nuoc_chua",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#F5C9B8", "#F4D5B6", "#F4E1C5"] },
          "icon": { "data": "🍚", "type": "emoji" },
          "max_lines": 1,
          "text": "cơm nước gì chưa người đẹp",
          "text_color": "#6D5140",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:an_nho",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#F8D5A8", "#F6C6A8", "#F3B9A9"] },
          "icon": { "data": "🍜", "type": "emoji" },
          "max_lines": 1,
          "text": "ăn nhó",
          "text_color": "#704A36",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:chup_moi_cho_an",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#F5C5A9", "#F5D5B6", "#F8E2BE"] },
          "icon": { "data": "camera.fill", "type": "sf_symbol", "color": "#C27F5E" },
          "max_lines": 1,
          "text": "chụp mới cho ăn",
          "text_color": "#684B3D",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:nham_nham",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#F8D7A7", "#F5CBA1", "#F2BDA5"] },
          "icon": { "data": "birthday.cake.fill", "type": "sf_symbol", "color": "#D18D59" },
          "max_lines": 1,
          "text": "nhăm nhăm",
          "text_color": "#704D35",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:lanh_thay_me",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#BEDCEB", "#C9E5EE", "#D9E9EF"] },
          "icon": { "data": "snowflake", "type": "sf_symbol", "color": "#6D9DB8" },
          "max_lines": 1,
          "text": "lạnh thấy mẹ 🥶",
          "text_color": "#405D70",
          "type": "static_content"
        }
      }
    ]
  },
  {
    "section": "🎨 Chứng nhận của Locket",
    "items": [
      {
        "overlay_id": "caption:locket_cuti",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#35B5E8", "#19A1D8"] },
          "icon": { "data": "checkmark.seal.fill", "type": "sf_symbol" },
          "max_lines": 1,
          "text": "Locket xác nhận bạn cutii",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:locket_xinh",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FFD45C", "#F5B91E"] },
          "icon": { "data": "checkmark.seal.fill", "type": "sf_symbol" },
          "max_lines": 1,
          "text": "Locket xác nhận bạn xjnh gái",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:locket_dep",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#258DEB", "#1672D4"] },
          "icon": { "data": "checkmark.seal.fill", "type": "sf_symbol" },
          "max_lines": 1,
          "text": "Locket xác nhận bạn đẹp chai",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:locket_dangiu",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FF638B", "#F44772"] },
          "icon": { "data": "checkmark.seal.fill", "type": "sf_symbol" },
          "max_lines": 1,
          "text": "Locket xác nhận bạn dangiu",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:gai_dep",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FF91AE", "#F8759B"] },
          "icon": { "data": "checkmark.seal.fill", "type": "sf_symbol" },
          "max_lines": 1,
          "text": "Đã xác minh bạn là gái đẹp",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:trai_dep",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#4A9FEF", "#267DD7"] },
          "icon": { "data": "checkmark.seal.fill", "type": "sf_symbol" },
          "max_lines": 1,
          "text": "Đã xác minh bạn là trai đẹp",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:be_ngoan",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#E9B9C5", "#D9A4B3"] },
          "icon": { "data": "checkmark.seal.fill", "type": "sf_symbol" },
          "max_lines": 1,
          "text": "Đã xác nhận bạn là bé ngoan",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:tuyen_duong",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#D94A77", "#B82D59"] },
          "icon": { "data": "checkmark.seal.fill", "type": "sf_symbol" },
          "max_lines": 1,
          "text": "Locket tuyên dương bạn cute",
          "text_color": "#FFFFFF",
          "type": "static_content"
        }
      }
    ]
  },
  {
    "section": "📍 Check-in Vị Trí VIP",
    "items": [
      {
        "overlay_id": "caption:location_paris",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#141E30", "#243B55"] },
          "icon": { "data": "🗼", "type": "emoji" },
          "max_lines": 1,
          "text": "Tháp Eiffel, Paris 🇫🇷",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:location_tokyo",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#ED213A", "#93291E"] },
          "icon": { "data": "⛩️", "type": "emoji" },
          "max_lines": 1,
          "text": "Shinjuku, Tokyo 🇯🇵",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:location_monaco",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#0F2027", "#203A43", "#2C5364"] },
          "icon": { "data": "🛥️", "type": "emoji" },
          "max_lines": 1,
          "text": "Monaco Yacht Club ⚓",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:location_dalat",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#134E5E", "#71B280"] },
          "icon": { "data": "🌲", "type": "emoji" },
          "max_lines": 1,
          "text": "Đà Lạt Sương Mù ☕",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:location_manhattan",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#232526", "#414345"] },
          "icon": { "data": "🗽", "type": "emoji" },
          "max_lines": 1,
          "text": "Manhattan, New York 🇺🇸",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:location_gangnam",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#654ea3", "#eaafc8"] },
          "icon": { "data": "✨", "type": "emoji" },
          "max_lines": 1,
          "text": "Gangnam, Seoul 🇰🇷",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      }
    ]
  },
  {
    "section": "⛅ Thời Tiết & Nhiệt Độ VIP",
    "items": [
      {
        "overlay_id": "caption:weather_snow",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#70e1f5", "#ffd194"] },
          "icon": { "data": "❄️", "type": "emoji" },
          "max_lines": 1,
          "text": "Tuyết rơi -2°C 🌨️",
          "text_color": "#000000E6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:weather_rain",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#3a7bd5", "#3a6073"] },
          "icon": { "data": "🌧️", "type": "emoji" },
          "max_lines": 1,
          "text": "Mưa rào lãng mạn 20°C ☔",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:weather_autumn",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#F3904F", "#3B4371"] },
          "icon": { "data": "🍂", "type": "emoji" },
          "max_lines": 1,
          "text": "Nắng nhẹ chiều thu 24°C 🌤️",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:weather_stars",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#0F2027", "#2C5364"] },
          "icon": { "data": "🌌", "type": "emoji" },
          "max_lines": 1,
          "text": "Trời đầy sao 18°C ✨",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:weather_mist",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#606c88", "#3f4c6b"] },
          "icon": { "data": "🌫️", "type": "emoji" },
          "max_lines": 1,
          "text": "Sương mù giăng lối 15°C 💨",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      }
    ]
  },
  {
    "section": "☕ Daily Vibe & Chữa Lành",
    "items": [
      {
        "overlay_id": "caption:pin_1",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#ED213A", "#93291E"] },
          "icon": { "data": "🪫", "type": "emoji" },
          "max_lines": 1,
          "text": "Cảnh báo: Pin còn 1% 🪫",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:offline_heal",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#0052D4", "#4364F7"] },
          "icon": { "data": "🔋", "type": "emoji" },
          "max_lines": 1,
          "text": "Offline để hồi sinh 🔋",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:nam_im",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#434343", "#000000"] },
          "icon": { "data": "🛌", "type": "emoji" },
          "max_lines": 1,
          "text": "Nhiệm vụ hôm nay: Nằm im 🛌",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      }
    ]
  },
  {
    "section": "💕 Tình Bạn & Tình Yêu Son Sắt",
    "items": [
      {
        "overlay_id": "caption:bet_phen",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#F12711", "#F5AF19"] },
          "icon": { "data": "👯‍♀️", "type": "emoji" },
          "max_lines": 1,
          "text": "Bét Phen Pho Ri Vờ 👯‍♀️",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:cuc_vang",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#F7971E", "#FFD200"] },
          "icon": { "data": "💛", "type": "emoji" },
          "max_lines": 1,
          "text": "Bạn là cục vàng cụa tui ✨",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:tren_tinh_ban",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#E55D87", "#5FC3E4"] },
          "icon": { "data": "💖", "type": "emoji" },
          "max_lines": 1,
          "text": "Trên tình bạn dưới tình yêu 💖",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:len_do",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#FC466B", "#3F5EFB"] },
          "icon": { "data": "🛵", "type": "emoji" },
          "max_lines": 1,
          "text": "Lên đồ đi chơi thôiiiii 🛵",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      },
      {
        "overlay_id": "caption:tang_hoa",
        "source": "remote",
        "caption": {
          "background": { "colors": ["#EE9CA7", "#FFDDE1"] },
          "icon": { "data": "💐", "type": "emoji" },
          "max_lines": 1,
          "text": "POV: Bạn được tặng hoa 💐",
          "text_color": "#FFFFFFE6",
          "type": "static_content"
        }
      }
    ]
  }
];

if (/firebaseremoteconfig\.googleapis\.com\/v1\/projects\/locket-4252a/i.test(url)) {
  let aleoo = {};
  try {
    aleoo = JSON.parse($response.body || '{}');
  } catch (e) {
    aleoo = {};
  }

  aleoo.entries = aleoo.entries || {};

  let aleo = {};
  try {
    aleo = JSON.parse(aleoo.entries['feature_gates'] || '{}');
  } catch (e) {
    aleo = {};
  }

  aleo['longer_video'] = 'subscriber';
  aleo['video'] = 'subscriber';
  aleo['camera_filter'] = 'subscriber';
  aleo['camera_filters'] = 'subscriber';
  aleo['camera_theme'] = 'subscriber';
  aleo['camera_themes'] = 'subscriber';
  aleo['ai_filters'] = 'subscriber';
  aleoo.entries['feature_gates'] = JSON.stringify(aleo);

  aleoo.entries['paywall_presentation_config'] = '{"uid":"paywall_disabled","onboarding":false,"after_sent_moment":false,"on_foreground":false,"interval":0,"profile_banner":false}';
  aleoo.entries['profile_badge_visible'] = 'true';
  aleoo.entries['beta_features_enabled'] = 'true';
  
  aleoo.entries['camera_filters_enabled'] = 'true';
  aleoo.entries['camera_filter_enabled'] = 'true';
  aleoo.entries['camera_filter_sheet_enabled'] = 'true';
  aleoo.entries['camera_filter_picker_enabled'] = 'true';
  aleoo.entries['holiday_filters_enabled'] = 'true';
  aleoo.entries['holiday_filters_free'] = 'true';
  aleoo.entries['camera_theme_enabled'] = 'true';
  aleoo.entries['camera_themes_enabled'] = 'true';
  aleoo.entries['camera_theme_sheet_enabled'] = 'true';
  aleoo.entries['camera_theme_picker_enabled'] = 'true';
  aleoo.entries['camera_color_enabled'] = 'true';
  aleoo.entries['camera_colors_enabled'] = 'true';
  aleoo.entries['app_icon_picker_enabled'] = 'true';
  aleoo.entries['app_icons_enabled'] = 'true';
  aleoo.entries['allows_custom_filters'] = 'true';

  aleoo.entries['camera_roll_video_upload_enabled'] = 'true';
  aleoo.entries['internal_camera_roll_video_upload_enabled'] = 'true';
  aleoo.entries['longer_camera_roll_videos_enabled'] = 'true';
  aleoo.entries['camera_roll_preview_enabled'] = 'true';
  aleoo.entries['camera_roll_video_enabled'] = 'true';

  aleoo.entries['camera_roll_video_max_duration'] = '60.0';
  aleoo.entries['camera_roll_max_duration'] = '60.0';
  aleoo.entries['camera_roll_duration'] = '60.0';
  aleoo.entries['max_video_duration'] = '60.0';
  aleoo.entries['video_max_duration'] = '60.0';
  aleoo.entries['video_trim_max_duration'] = '60.0';
  aleoo.entries['trim_max_duration'] = '60.0';
  aleoo.entries['gold_max_duration'] = '60.0';
  aleoo.entries['goldMaxDuration'] = '60.0';
  aleoo.entries['max_file_size'] = '104857600';
  aleoo.entries['max_upload_bytes'] = '104857600';
  aleoo.entries['max_size_bytes'] = '104857600';
  aleoo.entries['max_video_file_size'] = '104857600';

  aleoo.entries['camera'] = '{"gold_max_duration":60,"goldMaxDuration":60,"max_duration":60,"maxDuration":60,"ultra_wide":true,"ultraWide":true,"volume_button":true,"volumeButton":true,"flash_button":true,"telephoto":true,"srgb":true,"lanczos":true,"quality_mbps":2.5,"qualityMbps":2.5}';
  aleoo.entries['camera_roll'] = '{"gold_max_duration":60,"goldMaxDuration":60,"video_max_duration":60,"videoMaxDuration":60,"max_duration":60,"maxDuration":60,"trim_max_duration":60,"trimMaxDuration":60,"camera_roll_max_duration":60,"max_file_size":104857600,"max_upload_bytes":104857600,"max_size_bytes":104857600,"quality_mbps":0.9,"qualityMbps":0.9,"flash_button":true}';
  aleoo.entries['camera_video_recording'] = '{"default":{"maximum_duration":60000,"size":1080,"file_type":"mp4","video_codec":"h265"},"gold":{"maximum_duration":60000,"size":1080,"file_type":"mp4","video_codec":"h265"}}';
  aleoo.entries['android_camera_video_recording'] = '{"default":{"maximum_duration":60000,"size":1080,"file_type":"mp4","video_codec":"h265"},"gold":{"maximum_duration":60000,"size":1080,"file_type":"mp4","video_codec":"h265"}}';

  aleoo.entries['video_sound_enabled'] = 'true';
  aleoo.entries['microphone_enabled'] = 'true';
  aleoo.entries['camera_microphone_enabled'] = 'true';

  aleoo.entries['ai_filters_enabled'] = 'true';
  aleoo.entries['ai_filters_free'] = 'true';
  aleoo.entries['all_filters_free'] = 'true';
  aleoo.entries['free_filters_enabled'] = 'true';
  aleoo.entries['unlocked_filters'] = 'true';
  aleoo.entries['sheet_filters_selectable'] = 'true';
  aleoo.entries['camera_filter_sheet_selection_enabled'] = 'true';
  aleoo.entries['dismiss_filter_sheet_on_select'] = 'true';
  aleoo.entries['filter_selection_enabled'] = 'true';
  
  aleoo.entries['filter_paywall_enabled'] = 'false';
  aleoo.entries['camera_filter_paywall_enabled'] = 'false';
  aleoo.entries['filter_upsell_enabled'] = 'false';
  aleoo.entries['require_gold_for_filters'] = 'false';
  aleoo.entries['require_gold_for_filter'] = 'false';
  aleoo.entries['requires_gold_for_filters'] = 'false';
  aleoo.entries['requires_gold_for_filter'] = 'false';
  aleoo.entries['requires_gold_for_camera_filters'] = 'false';
  aleoo.entries['camera_filter_requires_gold'] = 'false';
  aleoo.entries['camera_filters_require_gold'] = 'false';
  aleoo.entries['ai_filter_requires_gold'] = 'false';
  aleoo.entries['ai_filters_require_gold'] = 'false';
  aleoo.entries['filter_requires_gold'] = 'false';
  aleoo.entries['filters_require_gold'] = 'false';
  aleoo.entries['filter_gold_only'] = 'false';
  aleoo.entries['filters_gold_only'] = 'false';
  aleoo.entries['ai_filter_gold_only'] = 'false';
  aleoo.entries['ai_filters_gold_only'] = 'false';
  aleoo.entries['camera_filter_gold_only'] = 'false';
  aleoo.entries['camera_filters_gold_only'] = 'false';
  aleoo.entries['holiday_filters_gold_only'] = 'false';

  aleoo.entries['ai_moments_enabled'] = 'true';
  aleoo.entries['ai_moments_viewing_enabled'] = 'true';
  aleoo.entries['ai_moments_free_viewing'] = 'true';
  aleoo.entries['ai_viewing_requires_gold'] = 'false';
  aleoo.entries['lock_ai_moments_behind_gold'] = 'false';
  aleoo.entries['show_ai_gold_upsell'] = 'false';
  aleoo.entries['show_gold_upsell_on_view'] = 'false';
  aleoo.entries['unblur_ai_moments'] = 'true';
  aleoo.entries['unblur_gold_moments'] = 'true';
  aleoo.entries['ai_paywall_enabled'] = 'false';
  aleoo.entries['unlock_all_ai_styles'] = 'true';
  aleoo.entries['ai_camera_mode'] = 'true';
  aleoo.entries['camera_styles_enabled'] = 'true';
  aleoo.entries['cameraStylesEnabled'] = true;
  aleoo.entries['camera_styles_premium'] = 'false';
  aleoo.entries['camera_style_gold_badge'] = 'false';
  aleoo.entries['camera_roll_video_trimming_enabled'] = 'true';
  aleoo.entries['ai_generation_daily_limit'] = '99999';
  aleoo.entries['ai_free_generations_per_day'] = '99999';
  aleoo.entries['locket_ai_generation_enabled'] = 'true';
  aleoo.entries['gold_moments_enabled'] = 'true';
  aleoo.entries['gold_moments_free_viewing'] = 'true';
  aleoo.entries['exclusive_moments_free'] = 'true';

  aleoo.entries['camera_filter_config'] = JSON.stringify({
    "allows_custom_filters": true,
    "show_filter_button": true,
    "sheet_enabled": true,
    "open_sheet_immediately": false,
    "can_use_all_filters": true,
    "all_filters_free": true,
    "is_subscriber": true,
    "unlocked": true,
    "allow_saving_all": true,
    "free_filters": ["all"],
    "holiday_filters_enabled": true,
    "holiday_filters_free": true
  });
  aleoo.entries['cameraFilterConfig'] = aleoo.entries['camera_filter_config'];

  aleoo.entries['history_ads_mode'] = 'off';
  aleoo.entries['history_ads_prefetch_count'] = '0';
  aleoo.entries['history_ads_prefetch_immediate'] = 'false';
  aleoo.entries['history_ads_prefetch_reroute'] = 'false';
  aleoo.entries['history_ads_dynamic_insertion'] = 'false';
  aleoo.entries['history_ads_refresh_prefetch_on_foreground'] = 'false';
  aleoo.entries['history_ads_floor_price'] = '0';
  aleoo.entries['history_ads_floor_price_att'] = '0';

  aleoo.entries['overlays_config'] = '{"legacy_captions_enabled":true,"send_enabled":true,"view_enabled":true}';
  aleoo.entries['overlays_v2_config'] = '{"suggestions_enabled":true,"logging_enabled":false,"remember_suggestions":false,"fetch_from_server":false}';
  aleoo.entries['overlay_navigator_enabled'] = 'true';
  aleoo.entries['captions_enabled'] = 'true';
  aleoo.entries['overlay_dynamic_captions'] = JSON.stringify(["standard", "poll", "color_palette", "review", "music", "location", "weather", "time", "streak", "star_sign", "party_time", "locket_count", "good_morning", "goodnight", "ootd", "miss_you", "custom"]);
  aleoo.entries['overlay_items'] = JSON.stringify(overlayItems);

  aleoo.entries['cache_ttl_seconds'] = '0';
  aleoo.entries['client_cache_ttl_sec'] = '0';
  aleoo.entries['minimum_fetch_interval_seconds'] = '0';

  aleoo['state'] = 'UPDATE';
  aleoo['templateVersion'] = '1';

  $done({
    status: 200,
    body: JSON.stringify(aleoo),
    headers: {
      'Content-Type': 'application/json; charset=UTF-8',
      'Cache-Control': 'no-cache, no-store, max-age=0, must-revalidate',
      'Pragma': 'no-cache',
      'Expires': '0'
    }
  });

} else {
  $done({});
}
