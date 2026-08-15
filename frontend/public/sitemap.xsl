<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="2.0" 
                xmlns:html="http://www.w3.org/TR/REC-html40"
                xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9"
                xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html lang="en">
      <head>
        <title>XML Sitemap | Shawaiz Ali Rehman Portfolio</title>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <style>
          * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
          }
          body {
            background-color: #080a0f;
            color: #e2e8f0;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
            padding: 40px 20px;
            line-height: 1.6;
          }
          .container {
            max-width: 900px;
            margin: 0 auto;
            background: #0d121c;
            border: 1px solid rgba(212, 163, 89, 0.25);
            border-radius: 12px;
            padding: 32px;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.6);
          }
          .header {
            border-bottom: 1px solid rgba(212, 163, 89, 0.2);
            padding-bottom: 20px;
            margin-bottom: 24px;
          }
          h1 {
            color: #fdf3d8;
            font-size: 24px;
            margin-bottom: 8px;
            display: flex;
            align-items: center;
            gap: 10px;
          }
          h1 span {
            color: #d4a359;
          }
          p.desc {
            color: #94a3b8;
            font-size: 14px;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 16px;
          }
          th {
            background: #131b2a;
            color: #d4a359;
            text-align: left;
            padding: 12px 16px;
            font-size: 13px;
            text-transform: uppercase;
            letter-spacing: 0.08em;
            border-bottom: 2px solid rgba(212, 163, 89, 0.3);
          }
          td {
            padding: 14px 16px;
            border-bottom: 1px solid #1a2336;
            font-size: 14px;
          }
          tr:hover td {
            background-color: #111827;
          }
          a {
            color: #60a5fa;
            text-decoration: none;
            word-break: break-all;
            transition: color 0.2s ease;
          }
          a:hover {
            color: #93c5fd;
            text-decoration: underline;
          }
          .badge {
            display: inline-block;
            padding: 2px 8px;
            border-radius: 4px;
            font-size: 12px;
            font-family: monospace;
            background: rgba(212, 163, 89, 0.15);
            color: #d4a359;
            border: 1px solid rgba(212, 163, 89, 0.3);
          }
          .footer {
            margin-top: 24px;
            font-size: 12px;
            color: #64748b;
            text-align: center;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1><span>&gt;_</span> Shawaiz Ali Rehman <span>— XML Sitemap</span></h1>
            <p class="desc">
              This is a search engine index document for crawlers like Googlebot and Bingbot. Total indexed entries: 
              <strong><xsl:value-of select="count(sitemap:urlset/sitemap:url)"/></strong>
            </p>
          </div>

          <table>
            <thead>
              <tr>
                <th>Location URL</th>
                <th>Last Modified</th>
                <th>Frequency</th>
                <th>Priority</th>
              </tr>
            </thead>
            <tbody>
              <xsl:for-each select="sitemap:urlset/sitemap:url">
                <tr>
                  <td>
                    <xsl:variable name="itemURL">
                      <xsl:value-of select="sitemap:loc"/>
                    </xsl:variable>
                    <a href="{$itemURL}"><xsl:value-of select="sitemap:loc"/></a>
                  </td>
                  <td>
                    <xsl:value-of select="sitemap:lastmod"/>
                  </td>
                  <td>
                    <span class="badge"><xsl:value-of select="sitemap:changefreq"/></span>
                  </td>
                  <td>
                    <span class="badge"><xsl:value-of select="sitemap:priority"/></span>
                  </td>
                </tr>
              </xsl:for-each>
            </tbody>
          </table>

          <div class="footer">
            Generated for search engine optimization • Shawaiz Ali Rehman Portfolio
          </div>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
