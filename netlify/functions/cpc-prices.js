exports.handler = async function () {
  const urls = [
    "https://vipmbr.cpc.com.tw/CPCSTN/ListPriceWebService.asmx/getCPCMarineFuelListPrice_International_JSON?",
    "https://vipmbr.cpc.com.tw/CPCSTN/ListPriceWebService.asmx/getCPCMarineFuelListPrice_International_XML?"
  ];

  const result = { json: null, xml: null };

  for (let i = 0; i < urls.length; i++) {
    try {
      const response = await fetch(urls[i], {
        headers: { "User-Agent": "Mozilla/5.0" }
      });

      if (!response.ok) continue;

      const body = await response.text();

      if (i === 0) {
        try {
          result.json = JSON.parse(body);
        } catch (_) {}
      } else {
        result.xml = body;
      }
    } catch (_) {}
  }

  if (!result.json && !result.xml) {
    return {
      statusCode: 502,
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        error: "Unable to retrieve CPC marine fuel feed"
      })
    };
  }

  return {
    statusCode: 200,
    headers: {
      "content-type": "application/json",
      "cache-control": "public, max-age=900"
    },
    body: JSON.stringify(result)
  };
};
