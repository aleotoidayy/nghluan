const quotaPath = "/api/quota";
const userPath = "/rest/2.0/membership/proxy/user";
const pointPath = "/rest/2.0/membership/proxy/point";
const getinfoPath = "/api/user/getinfo";
const subStatusPath = "/api/subscribe/status";
const tccPath = "/rest/1.0/operation/tcc/query";
const expire = 4102444800;
const quota = 109951162777600;

let url = $request.url;
let body = $response.body;

if (url.indexOf(quotaPath) !== -1) {
  let aleoo = JSON.parse(body);
  Object.assign(aleoo, {
    free: quota,
    total: quota,
    expire: false
  });
  if (aleoo.extra) {
    aleoo.extra.init_quota_type = "permanent_1024g_temp_0g";
    aleoo.extra.time_limit_quota_expire_time = expire;
  }
  $done({ body: JSON.stringify(aleoo) });
} else if (url.indexOf(userPath) !== -1) {
  let aleoo = JSON.parse(body);
  if (aleoo.data) {
    if (aleoo.data.member_info) {
      Object.assign(aleoo.data.member_info, {
        is_vip: 1,
        is_vip_level: 2,
        vip_end_time: expire,
        vip_end_time_without_grace: expire,
        vip_left_time: 2303683200
      });
    }
    if (aleoo.data.volume_member_info) {
      Object.assign(aleoo.data.volume_member_info, {
        is_vip: 1,
        volume_end_time: expire
      });
    }
  }
  $done({ body: JSON.stringify(aleoo) });
} else if (url.indexOf(pointPath) !== -1) {
  let aleoo = JSON.parse(body);
  if (aleoo.point_info) {
    Object.assign(aleoo.point_info, {
      available: 999999,
      frozen: 0,
      total: 999999
    });
  }
  $done({ body: JSON.stringify(aleoo) });
} else if (url.indexOf(getinfoPath) !== -1) {
  let aleoo = JSON.parse(body);
  if (Array.isArray(aleoo.records)) {
    aleoo.records.forEach(function (r) {
      r.vip_type = 2;
      r.is_svip_plus = 1;
    });
  }
  $done({ body: JSON.stringify(aleoo) });
} else if (url.indexOf(subStatusPath) !== -1) {
  let aleoo = JSON.parse(body);
  if (aleoo.data) {
    aleoo.data.is_subscribed = true;
  }
  $done({ body: JSON.stringify(aleoo) });
} else if (url.indexOf(tccPath) !== -1) {
  let aleoo = JSON.parse(body);
  if (aleoo.data && aleoo.data.group) {
    aleoo.data.group.premium_service_switch = "1";
  }
  $done({ body: JSON.stringify(aleoo) });
} else {
  $done({});
}
