---
title: "Building Resilient Infrastructure: Lessons from 99.98% Uptime"
excerpt: "Deep dive into our infrastructure architecture and the engineering decisions that led to industry-leading uptime metrics."
author: "Tommi"
date: "2024-01-15"
readTime: "8 min"
tags: ["Infrastructure", "DevOps", "Reliability"]
featured: true
---

# Building Resilient Infrastructure: Lessons from 99.98% Uptime

At Rotko Networks, we've achieved 99.98% uptime across our infrastructure. This didn't happen by accident—it's the result of careful planning, robust architecture, and lessons learned from years of running critical systems.

## The Foundation: Redundancy at Every Layer

Our infrastructure is built on the principle that every component can and will fail. Instead of trying to prevent failures, we design systems that gracefully handle them.

### Network Redundancy

We maintain multihomed BGP connections with ASN 142108, ensuring that if one upstream provider experiences issues, traffic automatically routes through our backup connections. Our edge routers are configured with 200G LAG for maximum throughput and redundancy.

### Geographic Distribution

Our nodes are distributed across multiple data centers in Southeast Asia:
- Primary: Bangkok, Thailand
- Secondary: Hong Kong
- Tertiary: Singapore
- Backup: European locations

## Monitoring and Alerting

Real-time monitoring is crucial for maintaining high uptime. We use a combination of:

- **Prometheus** for metrics collection
- **Grafana** for visualization
- **AlertManager** for intelligent alerting
- **Custom monitoring tools** for blockchain-specific metrics

## Lessons Learned

1. **Automate everything** - Manual processes are error-prone
2. **Test failure scenarios** - Regular chaos engineering exercises
3. **Monitor the monitors** - Ensure your monitoring systems are also redundant
4. **Document everything** - Clear runbooks save precious time during incidents

The result? 99.98% uptime and zero major incidents in the last 6 months.
