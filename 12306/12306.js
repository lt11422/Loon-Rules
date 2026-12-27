// 12306 开屏广告本地应答
(function () {
  var placementNo = "";
  try {
    placementNo = JSON.parse($request.body || "{}").placementNo || "";
  } catch (e) {}
  var result;
  if (placementNo === "0007") {
    result = {
      code: "00",
      materialsList: [{ billMaterialsId: "6491", filePath: "none", creativeType: 1 }],
      advertParam: { skipTime: 1 }
    };
  } else if (placementNo === "G0054") {
    result = { code: "00", materialsList: [{}] };
  } else {
    result = { code: "00", message: "无广告返回" };
  }
  var body = JSON.stringify(result);
  if (typeof $task !== "undefined") {
    $done({ body: body });
  } else {
    $done({ response: { status: 200, headers: { "Content-Type": "application/json" }, body: body } });
  }
})();
