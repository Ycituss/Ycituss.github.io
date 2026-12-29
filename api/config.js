/* =========================================================
 * 导航配置 —— 加网站只改这个文件就够了
 * =========================================================
 *
 * 字段说明：
 *   title    页面大标题
 *   subtitle 副标题（可为空字符串 ""）
 *   theme    "auto" 跟随系统 | "light" 浅色 | "dark" 深色
 *
 * sites 是一个分组数组，每个分组有：
 *   group 分组名称（如「常用」「工作」）
 *   items 该分组下的网站列表，每个网站：
 *     name 网站名称（必填）
 *     url  链接地址（必填，建议带 https://）
 *     desc 一句话描述（可选）
 *     icon 图标地址（可选；不填则自动用网站 favicon，
 *          再不行就用名称首字）
 *
 * 想加一个新网站，直接复制一行 items 里的对象改掉就行。
 * ========================================================= */

// 注意：必须挂到 window 上，app.js 才能读到（顶层 const 不会自动成为全局属性）
window.SITE_CONFIG = {
  title: "我的导航",
  subtitle: "常用入口与自娱自乐的小页面",
  theme: "light", // auto | light | dark

  sites: [
    {
      group: "我的页面",
      items: [
        { name: "星布谷地 · 星海资源图鉴", url: "https://www.ycitus.cn/other/xbgd/xh/", desc: "星域岛屿资源一览，地图与列表双视图" },
        { name: "星布谷地 · 花田摆放规划器", url: "https://www.ycitus.cn/other/xbgd/hh/", desc: "花朵杂交配方与花田摆放规划" },
        { name: "星布谷地 · 花田规划（重构版）", url: "https://www.ycitus.cn/other/xbgd/hh2/", desc: "按配对模型与负载约束生成 16×16 摆法" },
        { name: "星布谷地 · 作物规划摆放", url: "https://www.ycitus.cn/other/xbgd/zw/", desc: "作物种植规划与摆放方案" },
        { name: "大肥鱼 · 功能树图", url: "https://www.ycitus.cn/other/memtk/", desc: "功能结构树图，持续同步更新" },
        { name: "Minecraft 版本更新", url: "https://www.ycitus.cn/other/mcversion.html", desc: "Snapshot / Release 更新日志" },
        { name: "站点首页", url: "https://www.ycitus.cn/", desc: "个人站首页" },
        { name: "文件下载", url: "https://www.ycitus.cn/file/myapp.html", desc: "文件与应用下载" },
        { name: "云端数据同步 · 使用说明", url: "https://www.ycitus.cn/other/sync/", desc: "自用微型云端数据同步使用说明" },
      ],
    },
    {
      group: "远程与共享",
      items: [
        { name: "文件共享", url: "https://share.ycitus.top", desc: "电脑共享文件 · 需要动态密码" },
        { name: "MaaPetit 远程控制", url: "https://maa.ycitus.top", desc: "远程控制页面 · 需要动态密码" },
        { name: "云端数据同步", url: "https://sync.ycitus.top/admin", desc: "自用微型云端数据同步" },
      ],
    },
    {
      group: "内网",
      items: [
        { name: "产品管理登录（内网）", url: "http://product.ycitus.cn/login", desc: "产品管理登录页" },
        { name: "key绑定重置（内网）", url: "http://product.ycitus.cn/admin/unbind-key", desc: "key绑定重置页" },
      ],
    },
  ],
};
