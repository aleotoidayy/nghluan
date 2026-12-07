try {
  let headers = $request.headers || {};
  
  delete headers['If-None-Match'];
  delete headers['if-none-match'];
  delete headers['If-Modified-Since'];
  delete headers['if-modified-since'];
  delete headers['X-RevenueCat-ETag'];
  delete headers['x-revenuecat-etag'];
  delete headers['Accept-Encoding'];
  delete headers['accept-encoding'];

  $done({ headers });
} catch (e) {
  $done({});
}
