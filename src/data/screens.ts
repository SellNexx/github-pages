// Real product screenshots (from sellnexx.com), pre-sized to 800w and 1600w WebP in /public/images.
export type Screen = { src: string; alt: string; width: number; height: number };
const s = (name: string, alt: string, w = 2160, h = 1536): Screen => ({ src: `/images/${name}`, alt, width: w, height: h });

export const screens = {
  netDashboard: s('nettnexx-network-monitoring-dashboard', 'NettNexx global dashboard showing access points, connected clients, channel utilization, alerts and infrastructure health'),
  netWireless: s('nettnexx-wifi-access-point-monitoring', 'NettNexx access points view listing each access point with status, health, IP address, model, firmware and clients'),
  netTopology: s('nettnexx-live-network-topology-map', 'NettNexx live network map showing internet, firewalls, core and access switches, and access points'),
  netChannelPlan: s('nettnexx-wifi-channel-planning', 'NettNexx channel plan analysing 2.4 GHz and 5 GHz radio channel sharing and recommended actions'),
  guardDashboard: s('guardnexx-endpoint-security-dashboard', 'GuardNexx dashboard showing device compliance, MFA coverage, policy rollout, endpoint security and autonomous defense', 2880, 2048),
  guardDevices: s('guardnexx-device-management-inventory', 'GuardNexx devices view listing endpoints with posture, compliance and encryption status', 2880, 2048),
  guardAudit: s('guardnexx-tamper-evident-audit-log', 'GuardNexx Audit Vault with a hash-chained, tamper-evident log of sensitive actions', 2880, 2048),
  guardSelfHealing: s('guardnexx-drift-detection-self-healing', 'GuardNexx Self-Healing and Drift view showing drift events and automatic remediation against a baseline', 2880, 2048),
  guardShadowAI: s('guardnexx-shadow-ai-firewall', 'GuardNexx Shadow-AI Firewall with an AI domain policy and redaction proxy settings', 2880, 2048),
};
