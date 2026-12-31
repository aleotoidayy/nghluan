const about = "/drive/v1/about";
const vipinfo = "/vip/v1/vip/info";
const expire = "2099-01-01T00:00:00+08:00";
const quota = "10995116277760";

let url = $request.url;
let body = $response.body;

if (url.indexOf("/vip/v1/allSubscriptionStatus") !== -1) {
  let aleoo = JSON.parse(body);
  const subscribed = {
    subscribed: true,
    purchased: true,
    status: "ok",
    interval: "year",
    product: "sub.year.global",
    past_due_deadline: "",
    pay_type: "apple",
    region: "regional"
  };
  ["google", "stripe", "apple", "xiaomi", "payment_service"].forEach(function (k) {
    Object.assign(aleoo[k], subscribed);
  });
  $done({ body: JSON.stringify(aleoo) });
} else if (url.indexOf(about) !== -1) {
  let aleoo = JSON.parse(body);
  Object.assign(aleoo.quota, {
    limit: quota,
    usage: "0",
    usage_in_trash: "0",
    is_unlimited: true,
    complimentary: quota
  });
  if (aleoo.quotas && aleoo.quotas.cloud_download) {
    Object.assign(aleoo.quotas.cloud_download, {
      limit: "-1",
      usage: "0",
      usage_in_trash: "0",
      is_unlimited: true,
      complimentary: "-1"
    });
  }
  aleoo.user_type = 1;
  aleoo.expires_at = expire;
  $done({ body: JSON.stringify(aleoo) });
} else if (url.indexOf(vipinfo) !== -1) {
  let aleoo = JSON.parse(body);
  let d = aleoo.data;
  Object.assign(d, {
    expire: expire,
    ext_type: "regional",
    fee_record: "record",
    has_paid: "true",
    kind: 1,
    last_fee_date: "2026-01-01 00:00:00",
    status: "ok",
    type: "platinum"
  });
  if (d.extUserInfo) {
    d.extUserInfo.checkedInPremium = true;
    d.extUserInfo.userRegion = "regional";
  }
  if (Array.isArray(d.vipItem) && d.vipItem.length > 0) {
    d.vipItem.forEach(function (item) {
      Object.assign(item, {
        status: "ok",
        expire: expire,
        surplus_day: 510004015
      });
    });
  }
  $done({ body: JSON.stringify(aleoo) });
} else {
  $done({});
}
