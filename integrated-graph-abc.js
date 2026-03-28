/**
 * 大屏共用：ECharts 初始化项与关系图工具栏（保存图片、还原）。
 * 历史：由早期 A/B/C 单页脚本中的 init、toolbox 思路合并而来；当前数据见 demo05.json、three.json 与屏三内嵌 threeCircleData。
 */
const EC_INIT = {
  useDirtyRect: false,
  renderer: 'canvas',
  devicePixelRatio: typeof window !== 'undefined' && window.devicePixelRatio ? window.devicePixelRatio : 2
};

function graphToolbox(saveName) {
  return {
    show: true,
    orient: 'horizontal',
    right: 4,
    top: 4,
    itemSize: 15,
    iconStyle: { borderColor: '#94a3b8' },
    feature: {
      saveAsImage: {
        show: true,
        type: 'png',
        name: saveName || '拓扑图',
        backgroundColor: '#ffffff',
        pixelRatio: 2,
        excludeComponents: ['toolbox'],
        title: '保存为图片',
        iconStyle: { borderRadius: 4, color: '#334155' }
      },
      restore: { show: true, title: '还原' }
    }
  };
}
