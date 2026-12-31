import type { BlogPost } from '../types';

export const blogPosts: BlogPost[] = [
  {
    "slug": "mysql-composite-indexes-laravel",
    "title": "MySQL indexes for Laravel: match the index to the query",
    "excerpt": "How to choose composite index columns, read an EXPLAIN plan and avoid the query patterns that stop an index from working.",
    "coverImage": "/images/mysql-indexes.webp",
    "date": "2026-12-31",
    "readTime": "4 min read",
    "tags": [
      "MySQL",
      "Laravel",
      "Databases",
      "Performance"
    ],
    "content": [
      "A slow list page is often one missing index away from being fast. The difficult part is choosing the right one: the order of columns in a composite index decides which queries it can help. This guide starts from a typical Laravel query and works back to the index.",
      "## The short version",
      "- Put columns compared with `=` first, then the column you sort by.\n- Put range conditions such as `>` or `BETWEEN` last, because the columns after them cannot narrow the search any further.\n- Check the plan with `EXPLAIN` before and after. Do not guess.\n- Every index makes writes slower and uses memory, so remove the ones that are not used.",
      "## Start from the query",
      "Suppose a multi-tenant application shows the latest paid orders for one tenant:",
      "```php\nOrder::query()\n    ->where('tenant_id', $tenantId)\n    ->where('status', 'paid')\n    ->orderByDesc('created_at')\n    ->limit(20)\n    ->get();\n```",
      "With an index on `tenant_id` alone, MySQL finds every order for the tenant, discards the unpaid ones and sorts the rest, only to return twenty rows. The work grows with the tenant's history, not with the page size.",
      "## Build the index in the same order",
      "```php\nSchema::table('orders', function (Blueprint $table) {\n    $table->index(['tenant_id', 'status', 'created_at']);\n});\n```",
      "The two equality columns lead to one continuous section of the index. Inside that section, entries are already ordered by `created_at`, so MySQL can read the last twenty and stop. There is nothing left to sort.",
      "![Diagram: an index on tenant, status and created date narrows to one tenant, then to paid orders, then reads the newest 20 rows in order](/images/diagram-composite-index.webp)",
      "## Remember the leftmost prefix rule",
      "MySQL can use a composite index only from its left side. With `(tenant_id, status, created_at)`:",
      "- Filtering by `tenant_id` works.\n- Filtering by `tenant_id` and `status` works.\n- Filtering by `tenant_id` and sorting by `created_at` uses the first column, but still has to sort, because `status` sits in between.\n- Filtering by `status` alone generally cannot seek into this index.",
      "This also means a separate index on `tenant_id` is usually redundant once the composite index exists.",
      "## Avoid hiding the column",
      "Wrapping a column in a function stops MySQL from using a normal index on it as a range. Laravel's `whereDate` does exactly that:",
      "```php\n// Compares DATE(created_at), so the index range is lost\n$query->whereDate('created_at', '2026-12-01');\n\n// Compares the column itself, so the index range works\n$query->where('created_at', '>=', '2026-12-01')\n    ->where('created_at', '<', '2026-12-02');\n```",
      "A `LIKE` search with a leading wildcard, such as `%shirt`, has the same problem. Use a full-text index or a search engine for that.",
      "## Read the plan",
      "Laravel can show the plan for any query:",
      "```php\nOrder::query()\n    ->where('tenant_id', $tenantId)\n    ->where('status', 'paid')\n    ->orderByDesc('created_at')\n    ->limit(20)\n    ->explain()\n    ->dd();\n```",
      "Look at these fields first:",
      "- **type**: `ALL` is a full table scan. `ref` and `range` mean the index is narrowing the search.\n- **key**: the index MySQL actually chose. An index listed only under `possible_keys` was not used.\n- **rows**: an estimate of how many rows will be examined. Compare it with how many you return.\n- **Extra**: `Using filesort` means a separate sort step. `Using index` means the query was answered from the index alone.",
      "`EXPLAIN ANALYZE` reports real timings, but it runs the query to get them. Be careful with expensive queries in production.",
      "## Remove indexes safely",
      "MySQL 8 can hide an index from the optimizer without deleting it. Make it invisible, watch your slow queries for a while, and drop it only if nothing gets worse:",
      "```sql\nALTER TABLE orders ALTER INDEX orders_tenant_id_index INVISIBLE;\n\n-- Undo immediately if a query slows down\nALTER TABLE orders ALTER INDEX orders_tenant_id_index VISIBLE;\n```",
      "## Checklist",
      "1. Find the slow query in the slow query log or your monitoring tool.\n2. Run `EXPLAIN` against data that is close to production in size.\n3. Add one index that matches the filters first and the sort second.\n4. Run `EXPLAIN` again and compare `key`, `rows` and `Extra`.\n5. Check that write-heavy operations have not become slower.\n6. Look for older indexes that the new one makes redundant."
    ],
    "references": [
      {
        "title": "MySQL: multiple-column indexes",
        "url": "https://dev.mysql.com/doc/refman/8.4/en/multiple-column-indexes.html"
      },
      {
        "title": "MySQL: EXPLAIN output format",
        "url": "https://dev.mysql.com/doc/refman/8.4/en/explain-output.html"
      },
      {
        "title": "MySQL: invisible indexes",
        "url": "https://dev.mysql.com/doc/refman/8.4/en/invisible-indexes.html"
      },
      {
        "title": "Laravel: query builder",
        "url": "https://laravel.com/docs/13.x/queries"
      }
    ]
  },
  {
    "slug": "zero-downtime-laravel-migrations",
    "title": "Zero-downtime database migrations in Laravel",
    "excerpt": "Change a live table in five safe steps, so old and new code can run side by side during a release.",
    "coverImage": "/images/safe-migrations.webp",
    "date": "2026-12-31",
    "readTime": "4 min read",
    "tags": [
      "Laravel",
      "MySQL",
      "DevOps",
      "Databases"
    ],
    "content": [
      "During a deployment, old and new versions of your code usually run at the same time. A migration that suits only one of them will break the other. The safe approach is to split each risky change into small steps that both versions can live with. This is often called expand and contract.",
      "## The short version",
      "- Add first, remove last, and never do both in the same release.\n- Every step must work with the version before it and the version after it.\n- Move existing data in small batches, outside the migration.\n- Keep schema changes small, because MySQL cannot roll back a half-finished migration.",
      "## Why a simple rename breaks",
      "Renaming `name` to `full_name` looks like a one-line change:",
      "```php\n$table->renameColumn('name', 'full_name');\n```",
      "The moment it runs, every server and queue worker still on the old code fails when it writes to `name`. Deploying the code first only reverses the problem: the new code looks for a column that does not exist yet.",
      "![Diagram: five steps for a safe column change. Expand, write both, backfill, switch reads, contract](/images/diagram-expand-contract.webp)",
      "## Step 1: Expand",
      "Add the new column and make it nullable, so inserts from the old code still succeed:",
      "```php\nSchema::table('users', function (Blueprint $table) {\n    $table->string('full_name')->nullable();\n});\n```",
      "## Step 2: Write to both columns",
      "Release code that fills both columns but still reads the old one:",
      "```php\n$user->fill([\n    'name' => $name,\n    'full_name' => $name,\n])->save();\n```",
      "Wait until every web server and queue worker is running this version. Long-running workers keep old code in memory, so run `php artisan queue:restart` as part of the release.",
      "## Step 3: Backfill in batches",
      "Now copy the existing rows. Do this in a command or queued job instead of the migration, so a slow copy does not hold up the deployment:",
      "```php\nDB::table('users')\n    ->whereNull('full_name')\n    ->whereNotNull('name')\n    ->chunkById(1000, function ($users) {\n        DB::table('users')\n            ->whereIn('id', $users->pluck('id'))\n            ->whereNull('full_name')\n            ->update(['full_name' => DB::raw('name')]);\n\n        usleep(100_000);\n    });\n```",
      "- `chunkById` is the right choice here, because the update changes which rows match the filter. Plain `chunk` would skip rows.\n- The second `whereNull` avoids overwriting a value the application has just saved.\n- The short pause gives replicas and other queries room to keep up.\n- The job is safe to stop and run again.",
      "## Step 4: Switch reads",
      "Confirm that nothing is missing, then release code that reads `full_name`. Keep writing to both columns for now. If something goes wrong, you can return to the previous release without losing data.",
      "## Step 5: Contract",
      "When you are confident, release code that no longer mentions `name`. Only after that version is running everywhere should you drop the column in a separate migration. This is the one step you cannot easily undo, so there is no need to rush it.",
      "## Watch for locks",
      "Even a fast `ALTER TABLE` needs a brief exclusive lock on the table's metadata. If a long transaction is already using the table, the `ALTER` waits, and every new query on that table waits behind it. Set a short timeout so the migration fails instead of blocking your users:",
      "```php\nDB::statement('SET SESSION lock_wait_timeout = 5');\n```",
      "What the change itself costs in MySQL 8 depends on the operation:",
      "- **Adding a column** can usually be instant. In Laravel, chain `->instant()` to get an error instead of a slow table rebuild.\n- **Adding a normal index** allows reads and writes to continue, but it still uses disk and CPU while it builds.\n- **Changing a column's type** usually copies the whole table and blocks writes. Treat it like a rename: add a new column and move the data.",
      "## Checklist before you deploy",
      "1. Will the current code still work after this migration runs?\n2. Will the new code work if this migration has not run yet?\n3. Does the migration make only one change?\n4. Have you tested it on a copy with a realistic number of rows?\n5. If several servers deploy at once, are you using `php artisan migrate --isolated`?\n6. Do you know exactly how to go back?"
    ],
    "references": [
      {
        "title": "Laravel: migrations",
        "url": "https://laravel.com/docs/13.x/migrations"
      },
      {
        "title": "Laravel: chunking results",
        "url": "https://laravel.com/docs/13.x/queries#chunking-results"
      },
      {
        "title": "MySQL: online DDL operations",
        "url": "https://dev.mysql.com/doc/refman/8.4/en/innodb-online-ddl-operations.html"
      },
      {
        "title": "MySQL: metadata locking",
        "url": "https://dev.mysql.com/doc/refman/8.4/en/metadata-locking.html"
      }
    ]
  },
  {
    "slug": "redis-caching-laravel",
    "title": "Redis caching in Laravel: safe keys and no stampedes",
    "excerpt": "Design safe cache keys, protect the database when popular entries expire, and configure Redis correctly for caches and queues.",
    "coverImage": "/images/redis-caching.webp",
    "date": "2026-12-31",
    "readTime": "4 min read",
    "tags": [
      "Redis",
      "Laravel",
      "Performance",
      "Architecture"
    ],
    "content": [
      "Adding a cache is easy. Keeping it correct, and stopping it from failing at the busiest moment, is the real work. These are the decisions that matter most when using Redis with Laravel.",
      "## The short version",
      "- Put everything that changes the result into the cache key.\n- Give every entry an expiry time, even when you also clear it by hand.\n- Protect popular keys, so one expiry does not send every request to the database.\n- Keep cache and queue data on separate Redis instances.",
      "## Decide whether to cache at all",
      "A cache hides a slow query without fixing it. Improve the query first, then cache if the result is still expensive **and** is read far more often than it changes. For each entry, answer three questions:",
      "- How out of date can this be before someone notices?\n- Which events make it wrong?\n- What happens if Redis is empty or unavailable?",
      "## Design the key",
      "A key that leaves something out can show one customer's data to another. Include the tenant, any filters, and a version you can change when the format changes:",
      "```php\n$key = \"tenant:{$tenantId}:sales-summary:v2:{$from}:{$to}\";\n```",
      "Store plain arrays or numbers instead of whole Eloquent models. They are smaller, and a deployment that changes the model cannot break the entries already in the cache.",
      "## Prevent a cache stampede",
      "When a popular key expires, every request that arrives at that moment finds nothing and runs the same slow query. A cache that normally protects the database then causes a spike.",
      "![Diagram: without protection, many requests all reach the database when a key expires. With stale-while-revalidate, requests get the stale value and one refresh reaches the database](/images/diagram-cache-stampede.webp)",
      "Laravel's `Cache::flexible` handles this by serving a slightly old value while it refreshes:",
      "```php\n$summary = Cache::flexible($key, [300, 900], function () use ($tenantId) {\n    return $this->buildSalesSummary($tenantId);\n});\n```",
      "- **For the first 300 seconds** the value is fresh and is returned directly.\n- **From 300 to 900 seconds** the old value is returned at once, and the refresh runs after the response has been sent.\n- **After 900 seconds** the value has expired, and the next request has to wait for it.",
      "If old data is not acceptable, use a lock so that only one request rebuilds the value:",
      "```php\n$summary = Cache::get($key) ?? Cache::lock(\"lock:{$key}\", 10)->block(\n    5,\n    fn () => Cache::remember($key, 300, fn () => $this->buildSalesSummary($tenantId))\n);\n```",
      "The requests that were waiting find the finished value when they get the lock. Set the lock time longer than the rebuild normally takes, and handle `LockTimeoutException` for requests that wait too long.",
      "## Spread out expiry times",
      "If a job warms a thousand keys with the same expiry, they all expire together. A little randomness spreads the load:",
      "```php\nCache::put($key, $value, now()->addSeconds(3600 + random_int(0, 300)));\n```",
      "## Clear the cache after the commit",
      "Clearing a key inside a transaction leaves a gap: another request can read the old row and cache it again before you commit. Clear it afterwards:",
      "```php\nDB::transaction(function () use ($order, $key) {\n    $order->update(['status' => 'paid']);\n\n    DB::afterCommit(fn () => Cache::forget($key));\n});\n```",
      "A small race is still possible if a slow reader started before the commit. That is why an expiry time still matters: it limits how long a wrong value can survive.",
      "## Configure Redis for its job",
      "Redis applies its memory limit and eviction policy to the whole instance, not to each numbered database. That creates a conflict:",
      "- **A cache** should drop old entries when memory is full, for example with `allkeys-lru`.\n- **A queue** must never lose entries, so it needs `noeviction`.",
      "If both share one instance, either your cache stops accepting writes or your jobs can disappear. Use two instances.",
      "## Measure it",
      "```bash\nredis-cli INFO stats | grep -E 'keyspace_hits|keyspace_misses|evicted_keys'\n```",
      "- A low hit rate suggests keys that are too specific or expire too soon.\n- A growing `evicted_keys` count means the cache needs more memory or fewer entries.\n- Test with an empty cache too. If the application cannot survive that, a Redis restart will become an outage."
    ],
    "references": [
      {
        "title": "Laravel: cache",
        "url": "https://laravel.com/docs/13.x/cache"
      },
      {
        "title": "Laravel: database transactions",
        "url": "https://laravel.com/docs/13.x/database#database-transactions"
      },
      {
        "title": "Redis: key eviction",
        "url": "https://redis.io/docs/latest/develop/reference/eviction/"
      }
    ]
  },
  {
    "slug": "nginx-php-fpm-tuning",
    "title": "Tuning Nginx and PHP-FPM: how many workers do you need?",
    "excerpt": "Calculate a safe worker limit, set timeouts in the right order, and tell a 502 from a 504 before changing any settings.",
    "coverImage": "/images/php-fpm.webp",
    "date": "2026-12-31",
    "readTime": "4 min read",
    "tags": [
      "Nginx",
      "PHP",
      "Performance",
      "DevOps"
    ],
    "content": [
      "When a Laravel site slows down under load, raising `pm.max_children` is a common first reaction. Sometimes it helps. Sometimes it uses up the server's memory and makes everything worse. This guide shows how to choose the number, and how to tell when workers are not the problem.",
      "## The short version",
      "- One PHP-FPM worker handles one request at a time.\n- Memory sets the most workers you can run. Traffic and response time set how many you need.\n- A 502 and a 504 error point to different problems.\n- If workers are waiting on the database, adding more can make the database slower.",
      "![Diagram: requests go from Nginx to the PHP-FPM listen queue, then to a fixed set of workers, then to the database](/images/diagram-php-fpm.webp)",
      "## Work out how many workers fit",
      "First measure the average memory of a worker while the site is handling real traffic:",
      "```bash\nps --no-headers -o rss -C php-fpm8.4 \\\n  | awk '{ sum += $1; n++ } END { print sum / n / 1024 \" MB\" }'\n```",
      "The process name depends on your PHP version and system. This figure counts shared memory more than once, so it is on the cautious side.",
      "Then divide the memory you can spare by that number. For example, on a server with 4 GB:",
      "- Keep 1.5 GB for the operating system, Nginx and other services.\n- That leaves about 2,500 MB for PHP.\n- At 80 MB per worker, 2,500 / 80 gives about **31 workers**.",
      "If the database runs on the same server, reserve its memory first.",
      "## Work out how many you need",
      "Multiply requests per second by the average response time in seconds. At 40 requests per second and 0.25 seconds each, about **10 workers** are busy on average. Allow extra room for spikes and slow requests.",
      "Now compare the two numbers. If you need more workers than fit in memory, reducing the response time is usually better than buying a bigger server. Halving the response time halves the workers you need.",
      "## Configure the pool",
      "```ini\npm = static\npm.max_children = 30\npm.max_requests = 1000\n\npm.status_path = /fpm-status\nslowlog = /var/log/php-fpm/slow.log\nrequest_slowlog_timeout = 3s\nrequest_terminate_timeout = 60s\n```",
      "- `static` keeps every worker running. It is predictable and suits a server that only runs this application.\n- `dynamic` suits a server shared by several applications, where idle memory is useful elsewhere.\n- `pm.max_requests` restarts each worker after a set number of requests, which limits the effect of small memory leaks.\n- `slowlog` records what PHP was doing when a request passed the limit. It is often the quickest way to find the cause.",
      "## Set timeouts in the right order",
      "Nginx should wait slightly longer than PHP-FPM allows a request to run. Otherwise Nginx gives up while the worker is still busy on a response that nobody will receive.",
      "```nginx\nlocation ~ \\.php$ {\n    fastcgi_pass unix:/run/php/php8.4-fpm.sock;\n    fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;\n    include fastcgi_params;\n    fastcgi_read_timeout 65s;\n}\n```",
      "Do not solve slow pages by raising both timeouts. Move long work, such as exports and emails, to a queue.",
      "## Read the error correctly",
      "- **502 Bad Gateway**: Nginx could not get a valid response. PHP-FPM may be stopped, the socket path may be wrong, or the worker may have crashed or been killed.\n- **504 Gateway Timeout**: no answer arrived in time. The script may be slow, or the request may have waited too long for a free worker. Look for slow queries and slow external services.\n- **\"server reached pm.max_children\"** in the PHP-FPM log: every worker was busy. Check the slow log before raising the limit.",
      "## Watch the queue, not just the CPU",
      "The PHP-FPM status page shows whether requests are waiting. Allow access only from the server itself:",
      "```nginx\nlocation = /fpm-status {\n    allow 127.0.0.1;\n    deny all;\n    fastcgi_pass unix:/run/php/php8.4-fpm.sock;\n    include fastcgi_params;\n    fastcgi_param SCRIPT_FILENAME $document_root$fastcgi_script_name;\n}\n```",
      "- **listen queue** above zero for more than a moment means requests are waiting for a worker.\n- **max children reached** counts how often the pool has hit its limit.\n- **Low CPU with busy workers** usually means they are waiting on the database or an external API. More workers will not fix that.",
      "## Checklist",
      "1. Measure memory per worker under real traffic.\n2. Calculate the limit from memory, and the need from traffic.\n3. Turn on the slow log and the status page.\n4. Fix the slowest requests before adding workers.\n5. Change one setting, repeat the same load test, and compare the slowest 5% of requests, not only the average.\n6. Test the configuration with `php-fpm8.4 -t` and `nginx -t` before you reload."
    ],
    "references": [
      {
        "title": "PHP: PHP-FPM configuration",
        "url": "https://www.php.net/manual/en/install.fpm.configuration.php"
      },
      {
        "title": "PHP: PHP-FPM status page",
        "url": "https://www.php.net/manual/en/fpm.status.php"
      },
      {
        "title": "Nginx: FastCGI module",
        "url": "https://nginx.org/en/docs/http/ngx_http_fastcgi_module.html"
      }
    ]
  },
  {
    "slug": "scaling-laravel-for-high-traffic",
    "title": "A practical Laravel performance checklist",
    "excerpt": "Measure slow requests, reduce database work and move noncritical tasks into queues before adding infrastructure.",
    "coverImage": "/images/rtb.webp",
    "date": "2026-10-16",
    "readTime": "2 min read",
    "tags": [
      "Laravel",
      "Performance",
      "Architecture"
    ],
    "content": [
      "Fast applications start with a measurable request path. Before changing infrastructure, record response-time percentiles, database duration, query count and worker memory for a representative endpoint. A local test with warm caches is useful, but it does not represent production concurrency. Keep the workload and dataset stable when comparing changes.",
      "## Start with the database",
      "Inspect the SQL generated by an endpoint. A list of twenty campaigns can trigger twenty extra queries when relationships are loaded inside a loop. Eager-load relationships that the response actually needs, select only required columns and paginate large collections. Use an execution plan to check whether filters and ordering match an appropriate index; adding an index blindly can increase write cost without improving the expensive query.",
      "## Cache a defined result",
      "Cache data with a clear owner, expiry and invalidation rule. A public aggregate and a user-specific response need different keys. Include tenant and permission context where necessary, and never share private responses through a global cache key. A short time-to-live can limit staleness, but it does not replace deliberate invalidation after important writes.",
      "## Queue work with failure in mind",
      "Email, exports and reporting calculations often do not need to block an HTTP response. A queued job should carry a small identifier rather than a large serialized dataset, reload authoritative data and tolerate retries. Set timeouts and retry behavior together so slow work does not run concurrently twice. Separate long-running exports from short notifications when they have different latency requirements.",
      "## Validate the whole request",
      "Repeat the same workload after each change and compare tail latency, error rate and memory use. Watch database connections and queue backlog as well as CPU. A faster average response is a poor result if the slowest requests now time out. Record the tradeoff and keep a rollback path for configuration changes."
    ],
    "references": [
      {
        "title": "Laravel: Eloquent relationships",
        "url": "https://laravel.com/docs/13.x/eloquent-relationships"
      },
      {
        "title": "Laravel: queues",
        "url": "https://laravel.com/docs/13.x/queues"
      },
      {
        "title": "Laravel: cache",
        "url": "https://laravel.com/docs/13.x/cache"
      }
    ]
  },
  {
    "slug": "docker-terraform-deploy-pipeline",
    "title": "Repeatable releases with Docker, Terraform and AWS",
    "excerpt": "Separate application artifacts, infrastructure changes and release health checks to make deployments easier to diagnose.",
    "coverImage": "/images/cloud.webp",
    "date": "2026-10-16",
    "readTime": "1 min read",
    "tags": [
      "Docker",
      "Terraform",
      "AWS",
      "DevOps"
    ],
    "content": [
      "A repeatable deployment has three distinct inputs: an application artifact, an infrastructure definition and runtime configuration. Treating them separately makes failures easier to explain. A source commit identifies the code, an immutable image tag identifies the build, and a reviewed infrastructure plan identifies the environment change.",
      "## Build once and promote the artifact",
      "Build the application image in CI and tag it with a commit identifier. Run the relevant checks before publishing the artifact, then deploy that same artifact to each environment. Rebuilding separately for production can introduce different dependencies or build inputs. Keep secrets out of image layers and supply runtime configuration through an appropriate secrets service or environment mechanism.",
      "## Review infrastructure independently",
      "Terraform describes the infrastructure, but a plan still requires review. Check resource replacements, networking and permission changes before applying it. Store state using a backend with access controls and locking support, configured for that backend. State and plan files may contain sensitive values even when console output hides them; exclude them from source control.",
      "## Define readiness and rollback",
      "A process that has started is not necessarily ready to receive requests. Use an application health endpoint and a deployment policy that accounts for startup time. Decide what happens when the new version fails readiness checks. Keep the previous artifact available and make database changes compatible with both versions while a release is in progress.",
      "## Finish the release lifecycle",
      "Long-lived application processes need attention after a release. Reload queue workers so they use the new code, and verify that configuration caches reflect the intended environment. Review application logs and failed jobs after traffic moves. A completed deployment command is one signal; healthy requests and background work establish whether the release succeeded."
    ],
    "references": [
      {
        "title": "Terraform: state locking",
        "url": "https://developer.hashicorp.com/terraform/language/state/locking"
      },
      {
        "title": "Terraform: sensitive data",
        "url": "https://developer.hashicorp.com/terraform/language/manage-sensitive-data"
      },
      {
        "title": "Laravel: deployment",
        "url": "https://laravel.com/docs/13.x/deployment"
      }
    ]
  },
  {
    "slug": "reliable-mongodb-sql-server-sync",
    "title": "Designing a retry-safe database synchronization job",
    "excerpt": "Stable identifiers, bounded batches and durable checkpoints make cross-database reporting pipelines easier to recover.",
    "coverImage": "/images/sync.webp",
    "date": "2026-10-16",
    "readTime": "2 min read",
    "tags": [
      "MongoDB",
      "SQL Server",
      "Databases",
      "Architecture"
    ],
    "content": [
      "A synchronization job connects two systems with different models of data. MongoDB documents may contain nested or optional fields, while a reporting table expects consistent types and columns. Before writing the transfer loop, define what each destination field means, how missing values are represented and which system owns corrections.",
      "## Give every record a stable identity",
      "Use a source identifier that survives retries and enforce an appropriate unique key in the destination. Prefer a deterministic update-or-insert strategy over unconditional inserts. The goal is idempotency: processing the same source record twice should produce the same destination state, rather than duplicate reporting rows.",
      "## Bound the work",
      "Read a limited batch, transform it and write it before fetching more. Avoid loading an entire source collection into memory. If a timestamp drives incremental reads, add a stable tie-breaker such as the source identifier so records sharing a timestamp are not skipped. A small overlap window can help capture late updates, provided writes remain safe to repeat.",
      "## Commit progress after successful writes",
      "Persist the checkpoint only after destination writes succeed. A failure after writing rows but before saving the checkpoint will cause a replay, which is why stable keys matter. Advancing the checkpoint first can silently lose data. Define how invalid records are quarantined and surfaced rather than allowing one malformed document to block every future batch.",
      "## Plan for deletions and recovery",
      "An updated-at filter does not reveal hard-deleted records. Consider soft-deletion markers, explicit deletion events or periodic reconciliation depending on the source system. Change streams are another option when the deployment supports them, but require resume-token management and recovery when retained history is no longer available.",
      "## Observe correctness as well as speed",
      "Log batch identifiers, processed and rejected counts, duration and the current checkpoint without exposing private payloads. Compare source and destination aggregates periodically. A job can finish successfully and still map a field incorrectly; reconciliation checks and replay procedures are part of the pipeline design."
    ],
    "references": [
      {
        "title": "MongoDB: change streams and resuming",
        "url": "https://www.mongodb.com/docs/manual/changestreams/"
      }
    ]
  }
];
export const POSTS_PER_PAGE = 4;
export const getBlogPostBySlug = (slug: string) => blogPosts.find(post => post.slug === slug);
export const getAllTags = () => ['All', ...new Set(blogPosts.flatMap(post => post.tags))];
