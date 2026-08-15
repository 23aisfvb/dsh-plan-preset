/**
 * dsh-plan-preset — 纯组合补丁插件(零业务逻辑)。
 *
 * 所有行为都来自 ./cordis.patch.yml:把 `permission` 行的 read-only 预设
 * 显示名改为 "Plan" 并把审批策略改为 never(不准申请权限)。
 *
 * 本入口仅提供包级身份,保证与 Loader 的 bundle 解析兼容;
 * 组合中不会单独挂载本插件行。
 */
export const name = 'dsh-plan-preset'
export const inject = []

export function apply() {
  /* 全部行为由 cordis.patch.yml 的组合补丁提供,无运行时逻辑。 */
}
