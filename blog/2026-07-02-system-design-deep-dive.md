---
slug: system-design-deep-dive
title: "Demystifying System Design: From Monolith to Microservices"
authors: [slorber]
tags: [system-design, architecture, scaling, microservices]
---

In the early stages of a project, you focus entirely on writing code that works. But as your user base grows from ten users to ten million, your code is no longer the bottleneck—your **architecture** is.

System design is the process of defining the architecture, modules, interfaces, and data for a system to satisfy specific requirements. For developers looking to level up their skills (and ace system design interviews), understanding how systems scale is critical. 

Here is a practical breakdown of how to take a system from a single server monolith to a globally distributed microservices mesh.

<!-- truncate -->

## Phase 1: The Single Server (The Humble Monolith)

Every application starts here. You host your app server and database on the same virtual machine (e.g., an AWS EC2 instance). 

```
[ User ]  --->  [ Single Server (App + Database) ]
```

- **Pros**: Extremely simple to deploy, quick to build, and cheap to run.
- **Cons**: Single point of failure. If the database crashes or the server goes down, the entire app is offline.

---

## Phase 2: Horizontal vs. Vertical Scaling

When traffic increases and the single server begins to lag, you have two choices:

1. **Vertical Scaling (Scale Up)**: Add more CPU, RAM, and storage to your existing server.
   - *Limit*: Eventually, you hit physical hardware limits, and it becomes extremely expensive.
2. **Horizontal Scaling (Scale Out)**: Add more servers to share the load.
   - *Advantage*: Theoretically infinite scaling. This is the industry standard for production systems.

To scale horizontally, we must introduce a **Load Balancer**.

```
                 /---> [ App Server 1 ] \
[ User ] -> [ Load Balancer ] ---> [ App Server 2 ] ----> [ Shared Database ]
                 \---> [ App Server 3 ] /
```

---

## Phase 3: Speeding Up Reads with Caching

Databases are slow because they read from disk. To speed up read-heavy applications (like social media feeds), we store frequently accessed data in a fast, in-memory store like **Redis** or **Memcached**.

```
[ App Server ] ---> [ Cache (Redis) ]  -- (Cache Hit: fast!)
       |
       v
[ Database ]  -- (Cache Miss: slow, write back to cache)
```

---

## Phase 4: Decoupling with Message Queues

In a standard API, when a user uploads a profile picture, the server blocks the request, resizes the image, uploads it to S3, and then returns a response. This synchronous process wastes server threads.

Instead, we use **Asynchronous Processing** with Message Queues (e.g., RabbitMQ, Apache Kafka).

1. User uploads image.
2. Server writes a task to the **Queue**: `"Process image for user 123"`.
3. Server instantly returns a `202 Accepted` response.
4. A background **Worker Service** pulls from the queue, processes the image, and updates the database.

---

## The Ultimate Trade-off: Monolith vs. Microservices

Should you start with microservices? **Absolutely not.**

Microservices introduce significant network latency, complex debugging, and operational overhead. 
Start with a clean, modular monolith. Break components out into separate microservices only when:
1. Different parts of your app have distinct scaling requirements (e.g., the video processing service needs heavy GPUs, while the auth service needs minimal RAM).
2. Different development teams need to deploy code independently without stepping on each other's toes.

Building systems that scale is all about understanding trade-offs. No technology is a silver bullet!
