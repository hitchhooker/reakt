export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  content: string
  author: string
  date: string
  readTime: string
  tags: string[]
  featured: boolean
}

// Mock function to simulate reading markdown files
// In a real implementation, this would read from the file system
export function getAllPosts(): BlogPost[] {
  // This would normally read from content/blog/*.md files
  // For now, we'll return mock data that represents parsed markdown files
  const posts: BlogPost[] = [
    {
      slug: "building-resilient-infrastructure",
      title: "Building Resilient Infrastructure: Lessons from 99.98% Uptime",
      excerpt:
        "Deep dive into our infrastructure architecture and the engineering decisions that led to industry-leading uptime metrics.",
      content: `# Building Resilient Infrastructure: Lessons from 99.98% Uptime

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

The result? 99.98% uptime and zero major incidents in the last 6 months.`,
      author: "Tommi",
      date: "2024-01-15",
      readTime: "8 min",
      tags: ["Infrastructure", "DevOps", "Reliability"],
      featured: true,
    },
    {
      slug: "rust-in-production",
      title: "Rust in Production: Optimizing Blockchain Node Performance",
      excerpt:
        "How we leveraged Rust's memory safety and performance characteristics to build faster, more reliable blockchain infrastructure.",
      content: `# Rust in Production: Optimizing Blockchain Node Performance

When we decided to rebuild our blockchain infrastructure, Rust was the obvious choice. Here's why and how we did it.

## Why Rust?

### Memory Safety Without Garbage Collection

Rust's ownership system eliminates entire classes of bugs that plague systems programming:
- No null pointer dereferences
- No buffer overflows
- No memory leaks
- No data races

### Zero-Cost Abstractions

Rust allows us to write high-level code that compiles down to the same assembly as hand-optimized C.

## Performance Optimizations

### Async/Await with Tokio

We use Tokio for our async runtime, allowing us to handle thousands of concurrent connections efficiently:

\`\`\`rust
#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let listener = TcpListener::bind("127.0.0.1:8080").await?;
    
    loop {
        let (socket, _) = listener.accept().await?;
        tokio::spawn(handle_connection(socket));
    }
}
\`\`\`

### Custom Allocators

For high-frequency operations, we use custom allocators to reduce allocation overhead.

## Results

- **50% reduction** in memory usage compared to our previous Go implementation
- **3x improvement** in transaction processing speed
- **Zero crashes** due to memory safety issues in production

Rust has proven to be an excellent choice for blockchain infrastructure where performance and reliability are paramount.`,
      author: "Yass",
      date: "2024-01-10",
      readTime: "12 min",
      tags: ["Rust", "Blockchain", "Performance"],
      featured: true,
    },
    {
      slug: "bgp-routing-sea",
      title: "BGP Routing in Southeast Asia: Challenges and Solutions",
      excerpt:
        "Navigating the complex landscape of internet routing in SEA and building redundant, high-performance network paths.",
      content: `# BGP Routing in Southeast Asia: Challenges and Solutions

Southeast Asia presents unique challenges for internet infrastructure. Here's how we've built resilient routing.

## The Challenge

SEA's internet infrastructure is dominated by a few large providers, creating potential single points of failure.

## Our Solution

We've implemented multihomed BGP with strategic peering relationships across the region.

### Key Components

1. **Multiple upstream providers** in each region
2. **IXP connections** at BKNIX and AMS-IX
3. **Intelligent traffic engineering** based on real-time metrics

## Results

- 99.9% routing availability
- Sub-50ms latency across the region
- Automatic failover in under 30 seconds`,
      author: "Al",
      date: "2024-01-05",
      readTime: "10 min",
      tags: ["Networking", "BGP", "Infrastructure"],
      featured: false,
    },
    {
      slug: "web3-ux-design",
      title: "Web3 UX: Making Blockchain Accessible to Everyone",
      excerpt:
        "Design principles and technical approaches for creating intuitive blockchain interfaces that don't compromise on security.",
      content: `# Web3 UX: Making Blockchain Accessible to Everyone

Web3 interfaces don't have to be complicated. Here's how we make blockchain accessible.

## Design Principles

1. **Progressive disclosure** - Show complexity only when needed
2. **Clear feedback** - Always show transaction status
3. **Error prevention** - Validate before submission
4. **Familiar patterns** - Use web2 UX patterns where possible

## Technical Implementation

We use React with TypeScript for type safety and better developer experience.

## Results

- 40% reduction in user errors
- 60% faster onboarding
- 95% user satisfaction scores`,
      author: "Walt",
      date: "2023-12-28",
      readTime: "6 min",
      tags: ["UX", "Web3", "Frontend"],
      featured: false,
    },
    {
      slug: "mobile-first-staking",
      title: "Mobile-First Staking: Cross-Platform Development Insights",
      excerpt:
        "Building native mobile experiences for blockchain staking while maintaining security and performance across platforms.",
      content: `# Mobile-First Staking: Cross-Platform Development Insights

Building mobile apps for blockchain requires balancing security, performance, and user experience.

## Cross-Platform Strategy

We use React Native with platform-specific optimizations where needed.

## Security Considerations

- Secure key storage using device keychain
- Biometric authentication
- Transaction signing on device

## Performance Optimizations

- Lazy loading of blockchain data
- Efficient state management
- Background sync strategies

## Results

- 4.8/5 app store rating
- 50% faster transaction times
- 99.9% crash-free sessions`,
      author: "Allan",
      date: "2023-12-20",
      readTime: "9 min",
      tags: ["Mobile", "React Native", "Staking"],
      featured: false,
    },
  ]

  return posts
}

export function getFeaturedPosts(limit = 2): BlogPost[] {
  const allPosts = getAllPosts()
  return allPosts
    .filter((post) => post.featured)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit)
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  const allPosts = getAllPosts()
  return allPosts.find((post) => post.slug === slug)
}

export function getAllTags(): string[] {
  const allPosts = getAllPosts()
  const tags = new Set<string>()
  allPosts.forEach((post) => {
    post.tags.forEach((tag) => tags.add(tag))
  })
  return Array.from(tags).sort()
}
