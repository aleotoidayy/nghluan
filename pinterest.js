(function () {
  const aleooIsAd = (aleo) =>
    aleo !== null && typeof aleo === "object" && !Array.isArray(aleo) &&
    (aleo.is_promoted === true ||
     aleo.is_third_party_ad === true ||
     aleo.is_shopping_ad === true ||
     aleo.is_downstream_promotion === true ||
     !!aleo.ad_data);

  let aleooRemoved = 0;

  const aleooClean = (node) => {
    if (Array.isArray(node)) {
      return node.filter((item) => {
        if (aleooIsAd(item)) { aleooRemoved++; return false; }
        return true;
      }).map(aleooClean);
    }
    if (node !== null && typeof node === "object") {
      for (const key of Object.keys(node)) node[key] = aleooClean(node[key]);
    }
    return node;
  };

  try {
    const aleooData = JSON.parse($response.body);
    if (aleooData.data) aleooData.data = aleooClean(aleooData.data);
    if (aleooRemoved === 0) return $done({});
    console.log("Pinterest: đã xoá " + aleooRemoved + " quảng cáo");
    $done({ body: JSON.stringify(aleooData) });
  } catch (e) {
    console.log("Pinterest noads lỗi: " + e);
    $done({});
  }
})();
