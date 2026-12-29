(() => {
  /* 🧰️framework/🛍️products/💻️os/🔨️modules/🧑‍💻dev/🚚️distribution/🌐️static-site/🧬️schema/🔣️.json */
  var __️_default = {
    $schema: "http://json-schema.org/draft-07/schema#",
    $id: "https://semio-tech.com/schema/dev-distribution/static-site",
    definitions: {
      Text: { type: "object", additionalProperties: false, required: ["en", "de"], properties: { en: { type: "string", minLength: 1 }, de: { type: "string", minLength: 1 } } },
      BuildInputPath: {
        type: "string",
        pattern: "^(?!\\.git(?:/|$))(?!.*(?:^|/)\\.{1,2}(?:/|$))[^/\\\\:\\x00-\\x1f]+(?:/[^/\\\\:\\x00-\\x1f]+)*$"
      },
      BuildInput: {
        anyOf: [
          { $ref: "#/definitions/BuildInputPath" },
          { type: "array", minItems: 2, uniqueItems: true, items: { $ref: "#/definitions/BuildInputPath" } }
        ]
      },
      LoadClass: { enum: ["startup", "on-demand"] },
      SplitFile: {
        type: "object",
        additionalProperties: false,
        required: ["path", "type", "bytes", "sha256", "parts", "load"],
        properties: {
          path: { type: "string", minLength: 1 },
          type: { type: "string", minLength: 1 },
          encoding: { const: "identity" },
          bytes: { type: "integer", minimum: 0 },
          sha256: { type: "string", pattern: "^[0-9a-f]{64}$" },
          load: { $ref: "#/definitions/LoadClass" },
          parts: { type: "array", items: { type: "object", additionalProperties: false, required: ["path", "bytes"], properties: { path: { type: "string", minLength: 1 }, bytes: { type: "integer", minimum: 1, maximum: 20971520 } } } }
        }
      },
      Site: {
        type: "object",
        additionalProperties: false,
        required: ["host", "panes", "name", "title", "description", "image", "imageAlt"],
        properties: {
          host: { type: "string", pattern: "^[a-z0-9-]+(\\.[a-z0-9-]+)+$" },
          documentStorage: { const: "application", description: "Use the application's document storage. The site supplies only packed asset routes." },
          versioned: {
            type: "object",
            additionalProperties: false,
            required: ["stableRoots"],
            properties: {
              stableRoots: {
                type: "array",
                uniqueItems: true,
                items: { type: "string", pattern: '^(?![ .])(?!.*[ .]$)[^/\\\\:<>"|?*\\x00-\\x1f]+$(?![\\s\\S])' },
                description: "Root directories kept at their original URLs across releases, except for declared releaseRoots."
              },
              releaseRoots: {
                type: "array",
                uniqueItems: true,
                items: { type: "string", pattern: "^(?!\\.git(?:/|$))(?!.*(?:^|/)\\.{1,2}(?:/|$))[^/\\\\:\\x00-\\x1f]+(?:/[^/\\\\:\\x00-\\x1f]+)+$" },
                description: "Nested directories within a stableRoot whose new bytes are stored under the immutable release URL."
              }
            }
          },
          name: { type: "string", minLength: 1 },
          panes: { type: "array", minItems: 1, uniqueItems: true, items: { type: "string", minLength: 1 } },
          title: { $ref: "#/definitions/Text" },
          description: { $ref: "#/definitions/Text" },
          image: { type: "string", minLength: 1 },
          engines: { type: "array", uniqueItems: true, items: { enum: ["surface", "editor", "puzzle", "flow", "graph"] } },
          startupRoots: { type: "array", minItems: 1, uniqueItems: true, items: { $ref: "#/definitions/BuildInputPath" }, description: "Program roots whose Wasm cores are needed at startup." },
          onDemandRoots: { type: "array", uniqueItems: true, items: { $ref: "#/definitions/BuildInputPath" }, description: "Program roots whose large Wasm cores are packed for on-demand loading instead of startup." },
          packages: { type: "array", uniqueItems: true, items: { type: "string", minLength: 1 } },
          omit: { type: "array", uniqueItems: true, items: { type: "string", pattern: "^(?:[^*]+/|\\*\\.[a-z0-9]+)$" }, description: "Folders (ending in /) and *.suffix files of the build this site never requests." },
          requiredApps: { type: "array", minItems: 1, uniqueItems: true, items: { type: "object", additionalProperties: false, required: ["descriptor", "app"], properties: { descriptor: { $ref: "#/definitions/BuildInputPath" }, app: { type: "string", minLength: 1 } } } },
          requiredFiles: { type: "array", minItems: 1, uniqueItems: true, items: { $ref: "#/definitions/BuildInput" }, description: "Nonempty regular files required before packing. An array names alternatives for one file." },
          imageAlt: { $ref: "#/definitions/Text" }
        }
      },
      Sites: { type: "object", additionalProperties: { $ref: "#/definitions/Site" } },
      Rules: {
        type: "object",
        additionalProperties: false,
        required: ["maximumFileBytes", "maximumTotalBytes", "maximumPathUnits", "receipt", "skippedNames", "skippedSuffixes", "forbidden"],
        properties: {
          maximumFileBytes: { type: "integer" },
          maximumTotalBytes: { type: "integer" },
          maximumPathUnits: { type: "integer" },
          receipt: { type: "string" },
          skippedNames: { type: "array", items: { type: "string" } },
          skippedSuffixes: { type: "array", items: { type: "string" } },
          forbidden: { type: "array", items: { type: "object", additionalProperties: false, required: ["kind", "pattern"], properties: { kind: { type: "string" }, pattern: { type: "string" } } } }
        }
      },
      Receipt: {
        type: "object",
        additionalProperties: false,
        required: ["version", "host", "files"],
        properties: {
          version: { const: 1 },
          host: { type: "string" },
          release: { type: "string", maxLength: 12, pattern: "^[0-9a-f]{12}$" },
          deployedRelease: { type: "string", maxLength: 12, pattern: "^[0-9a-f]{12}$" },
          files: { type: "array", items: { type: "object", additionalProperties: false, required: ["path", "bytes", "sha256"], properties: { path: { type: "string", pattern: "^(?!/)(?!.*(^|/)\\.\\.?(/|$))(?!\\.git(/|$))[^\\\\:]+$" }, bytes: { type: "integer" }, sha256: { type: "string", pattern: "^[0-9a-f]{64}$" } } } }
        }
      }
    }
  };

  /* 🧰️framework/🛍️products/💻️os/🔨️modules/🧑‍💻dev/🚚️distribution/🌐️static-site/📐️policy/🟦️.ts */
  var part = __️_default.definitions.SplitFile.properties.parts.items.properties.bytes;
  var STATIC_SITE_PART_BYTES = part.maximum;
  function staticSitePartSizeV1(value) {
    return typeof value === "number" && Number.isSafeInteger(value) && value >= part.minimum && value <= part.maximum;
  }
  /* 🧰️framework/🛍️products/💻️os/🔨️modules/🔌️plugin/🌐️browser-bundle/📦️distribution/🗜️packed/🧬️schema/🔣️.json */
  var __️_default2 = {
    $schema: "http://json-schema.org/draft-07/schema#",
    $id: "https://json.schemas.assets.semio-tech.com/os/plugin/browser-bundle/distribution/packed.json",
    title: "Semio Packed Site Files",
    $ref: "#/$defs/PackedManifestV1",
    $defs: {
      PackedSitePolicyV1: {
        const: {
          manifestFile: "🧾️packed.json",
          manifestSchema: "semio.web.packed-files/v1",
          channel: "semio.packed-load.v1",
          cachePrefix: "semio-packed/",
          partBytes: 8388608,
          parallelParts: 3,
          attempts: 5,
          retryDelayMs: 500,
          stallMs: 30000,
          cacheReadMs: 100,
          minimumPackedBytes: 1048576,
          hostFileBytes: 1e8,
          hostSiteBytes: 1e9
        }
      },
      Sha256: {
        type: "string",
        pattern: "^[a-f0-9]{64}$"
      },
      PackedPartV1: {
        type: "object",
        additionalProperties: false,
        required: [
          "path",
          "bytes",
          "sha256"
        ],
        properties: {
          path: {
            type: "string",
            minLength: 1
          },
          bytes: {
            type: "integer",
            minimum: 1
          },
          sha256: {
            $ref: "#/$defs/Sha256"
          }
        }
      },
      PackedFileV1: {
        type: "object",
        additionalProperties: false,
        required: [
          "path",
          "bytes",
          "sha256",
          "encoding",
          "encodedBytes",
          "parts"
        ],
        properties: {
          path: {
            type: "string",
            minLength: 1
          },
          bytes: {
            type: "integer",
            minimum: 1
          },
          sha256: {
            $ref: "#/$defs/Sha256"
          },
          encoding: {
            const: "gzip"
          },
          encodedBytes: {
            type: "integer",
            minimum: 1
          },
          parts: {
            type: "array",
            minItems: 1,
            items: {
              $ref: "#/$defs/PackedPartV1"
            }
          }
        }
      },
      PackedManifestV1: {
        type: "object",
        additionalProperties: false,
        required: [
          "schema",
          "files"
        ],
        properties: {
          schema: {
            const: "semio.web.packed-files/v1"
          },
          files: {
            type: "array",
            items: {
              $ref: "#/$defs/PackedFileV1"
            }
          }
        }
      },
      PackedLoadStage: {
        enum: [
          "loading",
          "unpacking",
          "preparing",
          "ready",
          "failed",
          "cancelled"
        ]
      },
      PackedLoadCode: {
        enum: [
          "missing",
          "corrupt",
          "incomplete",
          "network",
          "insecure",
          "compile",
          "cancelled"
        ]
      },
      PackedLoadEvent: {
        type: "object",
        additionalProperties: false,
        required: [
          "kind",
          "file",
          "stage",
          "loadedBytes",
          "totalBytes",
          "unpackedBytes",
          "sizeBytes"
        ],
        properties: {
          kind: {
            const: "load"
          },
          file: {
            type: "string",
            minLength: 1
          },
          stage: {
            $ref: "#/$defs/PackedLoadStage"
          },
          loadedBytes: {
            type: "integer",
            minimum: 0
          },
          totalBytes: {
            type: "integer",
            minimum: 0
          },
          unpackedBytes: {
            type: "integer",
            minimum: 0
          },
          sizeBytes: {
            type: "integer",
            minimum: 0
          },
          code: {
            $ref: "#/$defs/PackedLoadCode"
          },
          part: {
            type: "string"
          }
        }
      },
      PackedLoadCommand: {
        type: "object",
        additionalProperties: false,
        required: [
          "kind"
        ],
        properties: {
          kind: {
            const: "cancel"
          }
        }
      }
    }
  };

  /* 🧰️framework/🛍️products/💻️os/🔨️modules/🔌️plugin/🌐️browser-bundle/📦️distribution/🗜️packed/📥️loader/🟦️.ts */
  var PACKED_LOAD_SCOPE_PREFIX = "semio-packed:";

  /* 🧰️framework/🛍️products/💻️os/🔨️modules/🧑‍💻dev/🚚️distribution/🌐️static-site/🛰️routes/🟦️.ts */
  var STATIC_SITE_DATABASE = "semio-static-store";
  var STATIC_SITE_PARTS_CACHE = "semio-parts";
  var LIMIT = 256 * 1024 * 1024;
  var STORES = ["documents", "owners", "blobs"];
  function staticSitePartDigestV1(path) {
    return /^(?:\/r\/[a-f0-9]{12})?\/semio-parts\/([a-f0-9]{64})\.gzpart$/u.exec(path)?.[1];
  }
  function staticSitePartCacheV1(path) {
    const name = path.startsWith("/r/") ? "semio-versioned-parts" : STATIC_SITE_PARTS_CACHE;
    return { name, key: path.replace(/^\/r\/[a-f0-9]{12}(?=\/semio-parts\/)/u, "") };
  }
  async function openStaticSitePartCacheV1(scope, name) {
    try {
      return await scope.caches?.open(name);
    } catch {
      return;
    }
  }
  function staticSitePartDigestRequiredV1(part) {
    const expected = staticSitePartDigestV1(part.path);
    if (!expected)
      throw new Error(`Invalid static site part address: ${part.path}`);
    if (!staticSitePartSizeV1(part.bytes))
      throw new Error(`Invalid static site part size: ${part.path}`);
    return expected;
  }
  async function readStaticSitePartV1(part, response, progress, crypto2 = globalThis.crypto, signal) {
    if (!response.ok || !response.body)
      throw new Error(`Static site part ${part.path} answered ${response.status} without a usable body`);
    const expected = staticSitePartDigestRequiredV1(part);
    const reader = response.body.getReader();
    let bytes = 0, body;
    const cancel = () => {
      reader.cancel(signal?.reason).catch(() => {
        return;
      });
    };
    signal?.addEventListener("abort", cancel, { once: true });
    try {
      if (signal?.aborted)
        cancel();
      signal?.throwIfAborted();
      body = new Uint8Array(part.bytes);
      for (let step = await reader.read();!step.done; step = await reader.read()) {
        signal?.throwIfAborted();
        if (step.value.byteLength > part.bytes - bytes) {
          const error = new Error(`Static site part exceeds its declared size: ${part.path}`);
          reader.cancel(error).catch(() => {
            return;
          });
          throw error;
        }
        body.set(step.value, bytes);
        bytes += step.value.byteLength;
        progress?.(step.value.byteLength);
      }
      signal?.throwIfAborted();
    } finally {
      signal?.removeEventListener("abort", cancel);
      reader.releaseLock();
    }
    if (bytes !== part.bytes)
      throw new Error(`Invalid static site part size: ${part.path}`);
    const digest = new Uint8Array(await crypto2.subtle.digest("SHA-256", body.buffer));
    signal?.throwIfAborted();
    const hex = Array.from(digest, (byte) => byte.toString(16).padStart(2, "0")).join("");
    if (hex !== expected)
      throw new Error(`Invalid static site part checksum: ${part.path}`);
    return new Blob([body.buffer]);
  }
  async function cachedStaticSitePartV1(part, cache, signal, crypto2 = globalThis.crypto) {
    signal.throwIfAborted();
    staticSitePartDigestRequiredV1(part);
    const { key } = staticSitePartCacheV1(part.path);
    const held = await cache?.match(key).catch(() => {
      return;
    });
    signal.throwIfAborted();
    if (!held)
      return;
    try {
      const body = await readStaticSitePartV1(part, held, undefined, crypto2, signal);
      signal.throwIfAborted();
      return new Response(body, { status: held.status, statusText: held.statusText, headers: held.headers });
    } catch {
      signal.throwIfAborted();
      await cache?.delete(key).catch(() => false);
      signal.throwIfAborted();
      return;
    }
  }

  class Refusal extends Error {
    status;
    constructor(status) {
      super(`refused ${status}`);
      this.status = status;
    }
  }
  function splitRoutePath(path) {
    try {
      return decodeURIComponent(path);
    } catch {
      return;
    }
  }
  function installStaticRoutesV1(site, scope = globalThis) {
    if (scope.__semioRoutes)
      return;
    scope.__semioStaticDocumentStorage = site.documentStorage;
    const network = scope.fetch.bind(scope), seen = new Map;
    const splitFiles = new Map;
    for (const file of site.files) {
      const path = splitRoutePath(file.path);
      if (path !== undefined && !splitFiles.has(path))
        splitFiles.set(path, file);
    }
    const splitFile = (pathname) => {
      const path = splitRoutePath(pathname);
      return path === undefined ? undefined : splitFiles.get(path);
    };
    const releases = [...new Set(site.entries.flatMap((entry) => /^\/r\/([a-f0-9]{12})\//u.exec(entry)?.[1] ?? []))];
    scope.__semioRoutes = (url) => url.origin === scope.location.origin && (splitFile(url.pathname) !== undefined || releases.some((release) => url.pathname.startsWith(`/r/${release}/`)));
    const empty = (status) => new Response(null, { status, headers: { "cache-control": "no-store" } });
    const bytes = (body, type) => new Response(body, { status: 200, headers: { "content-type": type, "cache-control": "no-store" } });
    const json = (status, body) => new Response(`${JSON.stringify(body)}
`, { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });
    const open = () => new Promise((resolve, reject) => {
      const request = scope.indexedDB.open(STATIC_SITE_DATABASE, 1);
      request.onupgradeneeded = () => {
        for (const name of STORES)
          request.result.createObjectStore(name);
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    async function transact(mode, body) {
      const database = await open();
      try {
        return await new Promise((resolve, reject) => {
          const transaction = database.transaction(STORES, mode, { durability: "strict" });
          let answer, complete = false, finished = false;
          const finish = () => {
            if (complete && finished)
              resolve(answer);
          };
          transaction.oncomplete = () => {
            complete = true;
            finish();
          };
          transaction.onabort = () => reject(transaction.error ?? new DOMException("transaction aborted", "AbortError"));
          const store = {
            get: (name, key) => new Promise((ready, fail) => {
              const request = transaction.objectStore(name).get(key);
              request.onsuccess = () => ready(request.result);
              request.onerror = () => fail(request.error ?? new Error("IndexedDB read failed"));
            }),
            put: (name, key, value) => void transaction.objectStore(name).put(value, key),
            refuse: (status) => {
              throw new Refusal(status);
            }
          };
          Promise.resolve().then(() => body(store)).then((value) => {
            answer = value;
            finished = true;
            finish();
          }, (error) => {
            try {
              transaction.abort();
            } catch {}
            reject(error);
          });
        });
      } finally {
        database.close();
      }
    }
    const unchanged = (key, row) => (seen.get(key) ?? 0) === (row?.revision ?? 0);
    async function backbone(request, url) {
      const uri = url.searchParams.get("uri");
      if (!uri)
        return empty(400);
      const report = url.pathname.slice("/semio-backbone/".length);
      if (report === "aside")
        return request.method === "GET" ? json(200, []) : empty(405);
      if (report === "opened" || report === "failed" || report === "cancelled")
        return request.method === "POST" ? empty(204) : empty(405);
      const key = `${uri}
${url.searchParams.get("documentId") ?? "studio"}`;
      const prefix = "/semio-backbone/canonical-bootstrap/";
      const action = url.pathname.startsWith(prefix) ? url.pathname.slice(prefix.length) : null;
      if (action === null && request.method === "GET") {
        const found = await transact("readonly", async (store) => ({ owner: await store.get("owners", key), row: await store.get("documents", key) }));
        seen.set(key, found.row?.revision ?? 0);
        const hidden = found.owner && found.owner.state !== "generic" && found.owner.state !== "published";
        return found.row && !hidden ? bytes(found.row.body, "application/octet-stream") : empty(204);
      }
      const body = await request.blob();
      if (body.size > LIMIT)
        return empty(413);
      if (action === null && request.method === "PUT") {
        const revision = await transact("readwrite", async (store) => {
          const owner = await store.get("owners", key), row = await store.get("documents", key);
          if (owner?.state === "reserved" || owner?.state === "published" || !unchanged(key, row))
            store.refuse(409);
          const next = (row?.revision ?? 0) + 1;
          if (owner?.state === "retired")
            store.put("owners", key, { epoch: owner.epoch, state: "generic" });
          store.put("documents", key, { revision: next, body });
          return next;
        });
        seen.set(key, revision);
        return bytes(new Uint8Array, "application/octet-stream");
      }
      if (action === "reserve" && request.method === "POST") {
        const capability = Array.from(scope.crypto.getRandomValues(new Uint8Array(32)), (byte) => byte.toString(16).padStart(2, "0")).join("");
        const epoch = await transact("readwrite", async (store) => {
          const owner = await store.get("owners", key);
          if (!unchanged(key, await store.get("documents", key)))
            store.refuse(409);
          const next = (owner?.epoch ?? 0) + 1;
          store.put("owners", key, { epoch: next, capability, state: "reserved" });
          return next;
        });
        return json(201, { schema: "semio.backbone.canonical-bootstrap-folder-mirror-owner/v1", epoch, capability });
      }
      const steps = { stage: "PUT", publish: "POST", retire: "POST" };
      if (action === null || steps[action] !== request.method)
        return empty(405);
      const epoch = Number(request.headers.get("x-semio-canonical-bootstrap-epoch"));
      const capability = (request.headers.get("authorization") ?? "").replace(/^SemioFolderBootstrap /u, "");
      const revision = await transact("readwrite", async (store) => {
        const owner = await store.get("owners", key);
        if (!owner || owner.epoch !== epoch || owner.capability !== capability || (action === "retire" ? owner.state !== "reserved" && owner.state !== "published" : owner.state !== "reserved"))
          return store.refuse(409);
        if (action === "stage")
          store.put("owners", key, { ...owner, archive: body });
        if (action === "retire")
          store.put("owners", key, { epoch, capability, state: "retired" });
        if (action !== "publish")
          return;
        if (!owner.archive)
          return store.refuse(409);
        const row = await store.get("documents", key), next = (row?.revision ?? 0) + 1;
        store.put("documents", key, { revision: next, body: owner.archive });
        store.put("owners", key, { epoch, capability, state: "published" });
        return next;
      });
      if (revision !== undefined)
        seen.set(key, revision);
      return empty(204);
    }
    async function blob(request, url) {
      if (request.method === "PUT") {
        const hash = url.searchParams.get("hash");
        if (!hash)
          return json(422, { code: "blob.hash-mismatch" });
        const body = await request.blob(), type = url.searchParams.get("mediaType") ?? "application/octet-stream";
        await transact("readwrite", async (store) => {
          if (!await store.get("blobs", hash))
            store.put("blobs", hash, { type, body });
        });
        return json(200, { hash });
      }
      if (request.method !== "GET")
        return empty(405);
      const hash = url.pathname.slice("/semio-blob/".length);
      if (!hash)
        return empty(400);
      const row = await transact("readonly", (store) => store.get("blobs", hash));
      return row ? bytes(row.body, row.type) : empty(404);
    }
    let cacheWriting = false;
    let cacheWaiting;
    function runCachePart(task) {
      cacheWriting = true;
      Promise.resolve().then(task).catch(() => {
        return;
      }).finally(() => {
        const next = cacheWaiting;
        cacheWaiting = undefined;
        if (next) {
          next.signal.removeEventListener("abort", next.cancel);
          runCachePart(next.run);
        } else
          cacheWriting = false;
      });
    }
    function cachePart(cache, key, verified, signal) {
      if (cacheWriting && cacheWaiting)
        return;
      const copy = verified.clone();
      const task = async () => {
        if (signal.aborted) {
          copy.body?.cancel().catch(() => {
            return;
          });
          return;
        }
        await cache.put(key, copy);
      };
      if (!cacheWriting) {
        runCachePart(task);
        return;
      }
      const waiting = { run: task, signal, cancel: () => {
        signal.removeEventListener("abort", waiting.cancel);
        if (cacheWaiting !== waiting)
          return;
        cacheWaiting = undefined;
        copy.body?.cancel().catch(() => {
          return;
        });
      } };
      cacheWaiting = waiting;
      signal.addEventListener("abort", waiting.cancel, { once: true });
      if (signal.aborted)
        waiting.cancel();
    }
    async function part(row, signal, progress) {
      const { path } = row;
      const { name, key } = staticSitePartCacheV1(path);
      const cache = await openStaticSitePartCacheV1(scope, name);
      const held = await cachedStaticSitePartV1(row, cache, signal, scope.crypto);
      if (held) {
        progress?.(row.bytes);
        return held;
      }
      const payload = await readStaticSitePartV1(row, await network(path, { signal }), progress, scope.crypto, signal);
      signal.throwIfAborted();
      const verified = new Response(payload, { headers: { "content-type": "application/gzip" } });
      if (cache && !signal.aborted)
        cachePart(cache, key, verified, signal);
      return verified;
    }
    const demand = new Set;
    let channel;
    const listen = () => {
      const name = scope.name;
      if (channel || typeof name !== "string" || !name.startsWith(PACKED_LOAD_SCOPE_PREFIX) || name.length === PACKED_LOAD_SCOPE_PREFIX.length || typeof scope.BroadcastChannel !== "function")
        return channel;
      try {
        channel = new scope.BroadcastChannel(__️_default2.$defs.PackedSitePolicyV1.const.channel + ":" + name.slice(PACKED_LOAD_SCOPE_PREFIX.length));
      } catch {
        return;
      }
      channel.onmessage = (event) => {
        if (event.data?.kind === "cancel")
          for (const owner of demand)
            owner.abort();
      };
      return channel;
    };
    function joined(file, requestSignal) {
      const cancellation = new AbortController;
      const signal = AbortSignal.any([requestSignal, cancellation.signal]);
      const progressChannel = file.load === "on-demand" ? listen() : undefined;
      const fileId = progressChannel ? file.path + "#" + scope.crypto.randomUUID() : file.path;
      const totalBytes = file.parts.reduce((sum, row) => sum + row.bytes, 0);
      let loadedBytes = 0, unpackedBytes = 0, terminal = false, reportedAt = 0;
      let lastStage;
      const report = (stage, code) => {
        if (!progressChannel)
          return;
        const now = Date.now();
        if ((stage === "loading" || stage === "unpacking") && stage === lastStage && now - reportedAt < 100)
          return;
        lastStage = stage;
        reportedAt = now;
        const event = { kind: "load", file: fileId, stage, loadedBytes, totalBytes, unpackedBytes, sizeBytes: file.bytes, ...code ? { code } : {} };
        try {
          progressChannel.postMessage(event);
        } catch {}
      };
      const finish = (stage, code) => {
        if (terminal)
          return;
        terminal = true;
        signal.removeEventListener("abort", aborted);
        demand.delete(cancellation);
        report(stage, code);
      };
      let output;
      const aborted = () => {
        finish("cancelled", "cancelled");
        output?.cancel(signal.reason).catch(() => {
          return;
        });
      };
      if (progressChannel) {
        demand.add(cancellation);
        report("loading");
      }
      signal.addEventListener("abort", aborted, { once: true });
      if (signal.aborted)
        aborted();
      let index = 0, reader;
      const parts = new ReadableStream({
        async pull(controller) {
          for (;; ) {
            signal.throwIfAborted();
            if (!reader) {
              if (index === file.parts.length)
                return controller.close();
              reader = (await part(file.parts[index++], signal, (bytes) => {
                loadedBytes += bytes;
                report("loading");
              })).body.getReader();
            }
            const step = await reader.read();
            signal.throwIfAborted();
            if (!step.done)
              return controller.enqueue(step.value);
            reader.releaseLock();
            reader = undefined;
          }
        },
        cancel(reason) {
          cancellation.abort(reason);
          return reader?.cancel(reason);
        }
      });
      const decoded = file.encoding === "identity" ? parts : parts.pipeThrough(new DecompressionStream("gzip"));
      output = decoded.getReader();
      const body = new ReadableStream({
        async pull(controller) {
          try {
            signal.throwIfAborted();
            const step = await output.read();
            signal.throwIfAborted();
            if (step.done) {
              finish("ready");
              controller.close();
              return;
            }
            unpackedBytes += step.value.byteLength;
            report("unpacking");
            controller.enqueue(step.value);
          } catch (error) {
            finish(signal.aborted ? "cancelled" : "failed", signal.aborted ? "cancelled" : "network");
            controller.error(error);
          }
        },
        cancel(reason) {
          cancellation.abort(reason);
          return output?.cancel(reason);
        }
      });
      return new Response(body, { headers: { "content-type": file.type } });
    }
    const failed = (error) => error instanceof Refusal ? empty(error.status) : error?.name === "QuotaExceededError" ? json(507, { code: "storage.full" }) : new Response(String(error), { status: 500 });
    function local(url) {
      if (url.origin !== scope.location.origin)
        return;
      if (site.documentStorage !== "application") {
        if (url.pathname === "/semio-backbone" || url.pathname.startsWith("/semio-backbone/"))
          return (request) => backbone(request, url).catch(failed);
        if (url.pathname === "/semio-blob" || url.pathname.startsWith("/semio-blob/"))
          return (request) => blob(request, url).catch(failed);
      }
      const file = splitFile(url.pathname);
      return file ? async (request) => joined(file, request.signal) : undefined;
    }
    scope.fetch = (input, init) => {
      const url = new URL(input instanceof Request ? input.url : String(input), scope.location.href);
      const answer = local(url);
      return answer ? answer(new Request(input instanceof Request ? input : url, init)) : network(input, init);
    };
  }

  /* 🧰️framework/🛍️products/💻️os/🔨️modules/🧑‍💻dev/🚚️distribution/🌐️static-site/🛰️routes/🚪️install/🟦️.ts */
  installStaticRoutesV1({ version: 1, files: [{ path: "/r/80f921de1f7e/%F0%9F%94%8C%EF%B8%8Fplugin-modules/%F0%9F%93%8B%EF%B8%8Fforms/semio_hub_forms_component.core.wasm.gz.bin", load: "startup", type: "application/octet-stream", encoding: "identity", bytes: 24149187, sha256: "a8f2f05fe5493d68305f1d17aaa5e60bcd05fc1ab07f35837b0f128dabc4b312", parts: [{ path: "/r/80f921de1f7e/semio-parts/934d88388d9b6989b382a0563d09d7e1d13b00253bc3fb0cadbbeccea499d6cf.gzpart", bytes: 20971520 }, { path: "/r/80f921de1f7e/semio-parts/cbb0fb2d4e74c7cb4bb07f4142755d3bf3805a1dbba4526de895e240f26126ca.gzpart", bytes: 3177667 }] }], entries: ["/r/80f921de1f7e/assets/entry-i6gIn8Y9.js"], documentStorage: "application" });
})();

class U{__destroy_into_raw(){const e=this.__wbg_ptr;return this.__wbg_ptr=0,Z.unregister(this),e}free(){const e=this.__destroy_into_raw();r.__wbg_dagsession_free(e,0)}attachCanvas(e,t,_,o){const s=r.dagsession_attachCanvas(this.__wbg_ptr,u(e),t,_,o);return w(s)}drawLodLabel(){let e,t;try{const s=r.__wbindgen_add_to_stack_pointer(-16);r.dagsession_drawLodLabel(s,this.__wbg_ptr);var _=a().getInt32(s+0,!0),o=a().getInt32(s+4,!0);return e=_,t=o,f(_,o)}finally{r.__wbindgen_add_to_stack_pointer(16),r.__wbindgen_export5(e,t,1)}}gpuReady(){return r.dagsession_gpuReady(this.__wbg_ptr)!==0}hostSnapshotJson(){let e,t;try{const d=r.__wbindgen_add_to_stack_pointer(-16);r.dagsession_hostSnapshotJson(d,this.__wbg_ptr);var _=a().getInt32(d+0,!0),o=a().getInt32(d+4,!0),s=a().getInt32(d+8,!0),c=a().getInt32(d+12,!0),b=_,g=o;if(c)throw b=0,g=0,w(s);return e=b,t=g,f(b,g)}finally{r.__wbindgen_add_to_stack_pointer(16),r.__wbindgen_export5(e,t,1)}}labelOverlayPaintStateJson(){let e,t;try{const d=r.__wbindgen_add_to_stack_pointer(-16);r.dagsession_labelOverlayPaintStateJson(d,this.__wbg_ptr);var _=a().getInt32(d+0,!0),o=a().getInt32(d+4,!0),s=a().getInt32(d+8,!0),c=a().getInt32(d+12,!0),b=_,g=o;if(c)throw b=0,g=0,w(s);return e=b,t=g,f(b,g)}finally{r.__wbindgen_add_to_stack_pointer(16),r.__wbindgen_export5(e,t,1)}}loadHostSnapshotJson(e){try{const o=r.__wbindgen_add_to_stack_pointer(-16),s=m(e,r.__wbindgen_export,r.__wbindgen_export2),c=l;r.dagsession_loadHostSnapshotJson(o,this.__wbg_ptr,s,c);var t=a().getInt32(o+0,!0),_=a().getInt32(o+4,!0);if(_)throw w(t)}finally{r.__wbindgen_add_to_stack_pointer(16)}}lodScaleJson(){let e,t;try{const s=r.__wbindgen_add_to_stack_pointer(-16);r.dagsession_lodScaleJson(s,this.__wbg_ptr);var _=a().getInt32(s+0,!0),o=a().getInt32(s+4,!0);return e=_,t=o,f(_,o)}finally{r.__wbindgen_add_to_stack_pointer(16),r.__wbindgen_export5(e,t,1)}}constructor(){const e=r.dagsession_new();return this.__wbg_ptr=e,Z.register(this,this.__wbg_ptr,this),this}nodeOverlaysJson(){let e,t;try{const d=r.__wbindgen_add_to_stack_pointer(-16);r.dagsession_nodeOverlaysJson(d,this.__wbg_ptr);var _=a().getInt32(d+0,!0),o=a().getInt32(d+4,!0),s=a().getInt32(d+8,!0),c=a().getInt32(d+12,!0),b=_,g=o;if(c)throw b=0,g=0,w(s);return e=b,t=g,f(b,g)}finally{r.__wbindgen_add_to_stack_pointer(16),r.__wbindgen_export5(e,t,1)}}pointerDown(e,t,_){r.dagsession_pointerDown(this.__wbg_ptr,e,t,_)}pointerMove(e,t){r.dagsession_pointerMove(this.__wbg_ptr,e,t)}pointerUp(e,t){r.dagsession_pointerUp(this.__wbg_ptr,e,t)}renderFrame(){try{const _=r.__wbindgen_add_to_stack_pointer(-16);r.dagsession_renderFrame(_,this.__wbg_ptr);var e=a().getInt32(_+0,!0),t=a().getInt32(_+4,!0);if(t)throw w(e)}finally{r.__wbindgen_add_to_stack_pointer(16)}}reorganize(e,t,_,o){try{const b=r.__wbindgen_add_to_stack_pointer(-16),g=m(e,r.__wbindgen_export,r.__wbindgen_export2),d=l;r.dagsession_reorganize(b,this.__wbg_ptr,g,d,t,_,u(o));var s=a().getInt32(b+0,!0),c=a().getInt32(b+4,!0);if(c)throw w(s)}finally{r.__wbindgen_add_to_stack_pointer(16)}}screenToWorld(e,t){const _=r.dagsession_screenToWorld(this.__wbg_ptr,e,t);return w(_)}setAutomaticLod(e){r.dagsession_setAutomaticLod(this.__wbg_ptr,e)}setCamera(e,t,_){r.dagsession_setCamera(this.__wbg_ptr,e,t,_)}setCanvasThemeJson(e){const t=m(e,r.__wbindgen_export,r.__wbindgen_export2),_=l;r.dagsession_setCanvasThemeJson(this.__wbg_ptr,t,_)}setForcedDrawLodLabel(e){const t=m(e,r.__wbindgen_export,r.__wbindgen_export2),_=l;r.dagsession_setForcedDrawLodLabel(this.__wbg_ptr,t,_)}setSize(e,t,_){r.dagsession_setSize(this.__wbg_ptr,e,t,_)}setWheelZoomActive(e){r.dagsession_setWheelZoomActive(this.__wbg_ptr,e)}takePendingOpenInstanceId(){try{const _=r.__wbindgen_add_to_stack_pointer(-16);r.dagsession_takePendingOpenInstanceId(_,this.__wbg_ptr);var e=a().getInt32(_+0,!0),t=a().getInt32(_+4,!0);let o;return e!==0&&(o=f(e,t),r.__wbindgen_export5(e,t*1,1)),o}finally{r.__wbindgen_add_to_stack_pointer(16)}}}Symbol.dispose&&(U.prototype[Symbol.dispose]=U.prototype.free);class j{__destroy_into_raw(){const e=this.__wbg_ptr;return this.__wbg_ptr=0,K.unregister(this),e}free(){const e=this.__destroy_into_raw();r.__wbg_graphsession_free(e,0)}alignSelection(e){try{const o=r.__wbindgen_add_to_stack_pointer(-16),s=m(e,r.__wbindgen_export,r.__wbindgen_export2),c=l;r.graphsession_alignSelection(o,this.__wbg_ptr,s,c);var t=a().getInt32(o+0,!0),_=a().getInt32(o+4,!0);if(_)throw w(t)}finally{r.__wbindgen_add_to_stack_pointer(16)}}attachCanvas(e,t,_,o){const s=r.graphsession_attachCanvas(this.__wbg_ptr,u(e),t,_,o);return w(s)}cancelAreaSelect(){r.graphsession_cancelAreaSelect(this.__wbg_ptr)}clearGhostNode(){r.graphsession_clearGhostNode(this.__wbg_ptr)}deleteSelection(){r.graphsession_deleteSelection(this.__wbg_ptr)}drawLodLabel(){let e,t;try{const s=r.__wbindgen_add_to_stack_pointer(-16);r.graphsession_drawLodLabel(s,this.__wbg_ptr);var _=a().getInt32(s+0,!0),o=a().getInt32(s+4,!0);return e=_,t=o,f(_,o)}finally{r.__wbindgen_add_to_stack_pointer(16),r.__wbindgen_export5(e,t,1)}}entityScreenJson(e,t){let _,o;try{const b=r.__wbindgen_add_to_stack_pointer(-16),g=m(e,r.__wbindgen_export,r.__wbindgen_export2),d=l,G=m(t,r.__wbindgen_export,r.__wbindgen_export2),L=l;r.graphsession_entityScreenJson(b,this.__wbg_ptr,g,d,G,L);var s=a().getInt32(b+0,!0),c=a().getInt32(b+4,!0);return _=s,o=c,f(s,c)}finally{r.__wbindgen_add_to_stack_pointer(16),r.__wbindgen_export5(_,o,1)}}gpuReady(){return r.graphsession_gpuReady(this.__wbg_ptr)!==0}hostSnapshotJson(){let e,t;try{const d=r.__wbindgen_add_to_stack_pointer(-16);r.graphsession_hostSnapshotJson(d,this.__wbg_ptr);var _=a().getInt32(d+0,!0),o=a().getInt32(d+4,!0),s=a().getInt32(d+8,!0),c=a().getInt32(d+12,!0),b=_,g=o;if(c)throw b=0,g=0,w(s);return e=b,t=g,f(b,g)}finally{r.__wbindgen_add_to_stack_pointer(16),r.__wbindgen_export5(e,t,1)}}hoveredChannelJson(){let e,t;try{const d=r.__wbindgen_add_to_stack_pointer(-16);r.graphsession_hoveredChannelJson(d,this.__wbg_ptr);var _=a().getInt32(d+0,!0),o=a().getInt32(d+4,!0),s=a().getInt32(d+8,!0),c=a().getInt32(d+12,!0),b=_,g=o;if(c)throw b=0,g=0,w(s);return e=b,t=g,f(b,g)}finally{r.__wbindgen_add_to_stack_pointer(16),r.__wbindgen_export5(e,t,1)}}hoveredNodeId(){try{const _=r.__wbindgen_add_to_stack_pointer(-16);r.graphsession_hoveredNodeId(_,this.__wbg_ptr);var e=a().getInt32(_+0,!0),t=a().getInt32(_+4,!0);let o;return e!==0&&(o=f(e,t),r.__wbindgen_export5(e,t*1,1)),o}finally{r.__wbindgen_add_to_stack_pointer(16)}}labelOverlayPaintStateJson(){let e,t;try{const d=r.__wbindgen_add_to_stack_pointer(-16);r.graphsession_labelOverlayPaintStateJson(d,this.__wbg_ptr);var _=a().getInt32(d+0,!0),o=a().getInt32(d+4,!0),s=a().getInt32(d+8,!0),c=a().getInt32(d+12,!0),b=_,g=o;if(c)throw b=0,g=0,w(s);return e=b,t=g,f(b,g)}finally{r.__wbindgen_add_to_stack_pointer(16),r.__wbindgen_export5(e,t,1)}}lodScaleJson(){let e,t;try{const s=r.__wbindgen_add_to_stack_pointer(-16);r.graphsession_lodScaleJson(s,this.__wbg_ptr);var _=a().getInt32(s+0,!0),o=a().getInt32(s+4,!0);return e=_,t=o,f(_,o)}finally{r.__wbindgen_add_to_stack_pointer(16),r.__wbindgen_export5(e,t,1)}}constructor(){const e=r.graphsession_new();return this.__wbg_ptr=e,K.register(this,this.__wbg_ptr,this),this}pickTargetsAtScreenJson(e,t){let _,o;try{const b=r.__wbindgen_add_to_stack_pointer(-16);r.graphsession_pickTargetsAtScreenJson(b,this.__wbg_ptr,e,t);var s=a().getInt32(b+0,!0),c=a().getInt32(b+4,!0);return _=s,o=c,f(s,c)}finally{r.__wbindgen_add_to_stack_pointer(16),r.__wbindgen_export5(_,o,1)}}pointerCancelScreen(){r.graphsession_pointerCancelScreen(this.__wbg_ptr)}pointerDownScreen(e,t,_,o,s,c){r.graphsession_pointerDownScreen(this.__wbg_ptr,e,t,_,o,s,c)}pointerMoveScreen(e,t,_,o,s){r.graphsession_pointerMoveScreen(this.__wbg_ptr,e,t,_,o,s)}pointerUpScreen(e,t,_,o,s){r.graphsession_pointerUpScreen(this.__wbg_ptr,e,t,_,o,s)}renderFrame(){try{const _=r.__wbindgen_add_to_stack_pointer(-16);r.graphsession_renderFrame(_,this.__wbg_ptr);var e=a().getInt32(_+0,!0),t=a().getInt32(_+4,!0);if(t)throw w(e)}finally{r.__wbindgen_add_to_stack_pointer(16)}}reorganize(e,t,_,o){try{const b=r.__wbindgen_add_to_stack_pointer(-16),g=m(e,r.__wbindgen_export,r.__wbindgen_export2),d=l;r.graphsession_reorganize(b,this.__wbg_ptr,g,d,t,_,u(o));var s=a().getInt32(b+0,!0),c=a().getInt32(b+4,!0);if(c)throw w(s)}finally{r.__wbindgen_add_to_stack_pointer(16)}}screenToWorld(e,t){const _=r.graphsession_screenToWorld(this.__wbg_ptr,e,t);return w(_)}selectAll(){r.graphsession_selectAll(this.__wbg_ptr)}selectedNodeIds(){const e=r.graphsession_selectedNodeIds(this.__wbg_ptr);return w(e)}selectionPreviewCrossing(){return r.graphsession_selectionPreviewCrossing(this.__wbg_ptr)!==0}selectionPreviewMethod(){let e,t;try{const s=r.__wbindgen_add_to_stack_pointer(-16);r.graphsession_selectionPreviewMethod(s,this.__wbg_ptr);var _=a().getInt32(s+0,!0),o=a().getInt32(s+4,!0);return e=_,t=o,f(_,o)}finally{r.__wbindgen_add_to_stack_pointer(16),r.__wbindgen_export5(e,t,1)}}selectionPreviewPointsJson(){let e,t;try{const s=r.__wbindgen_add_to_stack_pointer(-16);r.graphsession_selectionPreviewPointsJson(s,this.__wbg_ptr);var _=a().getInt32(s+0,!0),o=a().getInt32(s+4,!0);return e=_,t=o,f(_,o)}finally{r.__wbindgen_add_to_stack_pointer(16),r.__wbindgen_export5(e,t,1)}}selectionUnionBoundsScreenJson(){let e,t;try{const s=r.__wbindgen_add_to_stack_pointer(-16);r.graphsession_selectionUnionBoundsScreenJson(s,this.__wbg_ptr);var _=a().getInt32(s+0,!0),o=a().getInt32(s+4,!0);return e=_,t=o,f(_,o)}finally{r.__wbindgen_add_to_stack_pointer(16),r.__wbindgen_export5(e,t,1)}}setAutomaticLod(e){r.graphsession_setAutomaticLod(this.__wbg_ptr,e)}setCanvasThemeJson(e){const t=m(e,r.__wbindgen_export,r.__wbindgen_export2),_=l;r.graphsession_setCanvasThemeJson(this.__wbg_ptr,t,_)}setForcedDrawLodLabel(e){const t=m(e,r.__wbindgen_export,r.__wbindgen_export2),_=l;r.graphsession_setForcedDrawLodLabel(this.__wbg_ptr,t,_)}setGhostNodeJson(e){const t=m(e,r.__wbindgen_export,r.__wbindgen_export2),_=l;r.graphsession_setGhostNodeJson(this.__wbg_ptr,t,_)}setSize(e,t,_){r.graphsession_setSize(this.__wbg_ptr,e,t,_)}sliderOverlayStateJson(){let e,t;try{const d=r.__wbindgen_add_to_stack_pointer(-16);r.graphsession_sliderOverlayStateJson(d,this.__wbg_ptr);var _=a().getInt32(d+0,!0),o=a().getInt32(d+4,!0),s=a().getInt32(d+8,!0),c=a().getInt32(d+12,!0),b=_,g=o;if(c)throw b=0,g=0,w(s);return e=b,t=g,f(b,g)}finally{r.__wbindgen_add_to_stack_pointer(16),r.__wbindgen_export5(e,t,1)}}syncFromSceneJson(e){try{const o=r.__wbindgen_add_to_stack_pointer(-16),s=m(e,r.__wbindgen_export,r.__wbindgen_export2),c=l;r.graphsession_syncFromSceneJson(o,this.__wbg_ptr,s,c);var t=a().getInt32(o+0,!0),_=a().getInt32(o+4,!0);if(_)throw w(t)}finally{r.__wbindgen_add_to_stack_pointer(16)}}syncFromScenePack(e){try{const o=r.__wbindgen_add_to_stack_pointer(-16),s=y(e,r.__wbindgen_export),c=l;r.graphsession_syncFromScenePack(o,this.__wbg_ptr,s,c);var t=a().getInt32(o+0,!0),_=a().getInt32(o+4,!0);if(_)throw w(t)}finally{r.__wbindgen_add_to_stack_pointer(16)}}syncInteraction(e,t){try{const b=r.__wbindgen_add_to_stack_pointer(-16),g=m(e,r.__wbindgen_export,r.__wbindgen_export2),d=l;var _=h(t)?0:m(t,r.__wbindgen_export,r.__wbindgen_export2),o=l;r.graphsession_syncInteraction(b,this.__wbg_ptr,g,d,_,o);var s=a().getInt32(b+0,!0),c=a().getInt32(b+4,!0);if(c)throw w(s)}finally{r.__wbindgen_add_to_stack_pointer(16)}}takeGraphEditsJson(){let e,t;try{const s=r.__wbindgen_add_to_stack_pointer(-16);r.graphsession_takeGraphEditsJson(s,this.__wbg_ptr);var _=a().getInt32(s+0,!0),o=a().getInt32(s+4,!0);return e=_,t=o,f(_,o)}finally{r.__wbindgen_add_to_stack_pointer(16),r.__wbindgen_export5(e,t,1)}}takePendingOpenInstanceId(){try{const _=r.__wbindgen_add_to_stack_pointer(-16);r.graphsession_takePendingOpenInstanceId(_,this.__wbg_ptr);var e=a().getInt32(_+0,!0),t=a().getInt32(_+4,!0);let o;return e!==0&&(o=f(e,t),r.__wbindgen_export5(e,t*1,1)),o}finally{r.__wbindgen_add_to_stack_pointer(16)}}takeSelectionGatherJson(){try{const _=r.__wbindgen_add_to_stack_pointer(-16);r.graphsession_takeSelectionGatherJson(_,this.__wbg_ptr);var e=a().getInt32(_+0,!0),t=a().getInt32(_+4,!0);let o;return e!==0&&(o=f(e,t),r.__wbindgen_export5(e,t*1,1)),o}finally{r.__wbindgen_add_to_stack_pointer(16)}}viewport(){const e=r.graphsession_viewport(this.__wbg_ptr);return w(e)}wheelScreen(e,t,_,o,s){r.graphsession_wheelScreen(this.__wbg_ptr,e,t,_,o,s)}worldFromScreen(e,t){const _=r.graphsession_worldFromScreen(this.__wbg_ptr,e,t);return w(_)}}Symbol.dispose&&(j.prototype[Symbol.dispose]=j.prototype.free);class O{static __wrap(e){const t=Object.create(O.prototype);return t.__wbg_ptr=e,X.register(t,t.__wbg_ptr,t),t}__destroy_into_raw(){const e=this.__wbg_ptr;return this.__wbg_ptr=0,X.unregister(this),e}free(){const e=this.__destroy_into_raw();r.__wbg_kernelhost_free(e,0)}activate(e){const t=y(e,r.__wbindgen_export),_=l,o=r.kernelhost_activate(this.__wbg_ptr,t,_);return w(o)}complete(e,t,_){const o=y(e,r.__wbindgen_export),s=l,c=y(t,r.__wbindgen_export),b=l,g=r.kernelhost_complete(this.__wbg_ptr,o,s,c,b,_);return w(g)}static create(e,t,_){const o=r.kernelhost_create(e,t,_);return w(o)}metrics(){const e=r.kernelhost_metrics(this.__wbg_ptr);return w(e)}submit(e){const t=y(e,r.__wbindgen_export),_=l,o=r.kernelhost_submit(this.__wbg_ptr,t,_);return w(o)}tick(e){const t=r.kernelhost_tick(this.__wbg_ptr,e);return w(t)}}Symbol.dispose&&(O.prototype[Symbol.dispose]=O.prototype.free);function ze(){r.initialize_browser_clock()}function qe(i){const e=y(i,r.__wbindgen_export),t=l;return r.semioSetEmojiOutlineFace(e,t)!==0}function Ee(i,e,t,_,o,s,c){try{const d=r.__wbindgen_add_to_stack_pointer(-16),G=y(i,r.__wbindgen_export),L=l,_e=y(e,r.__wbindgen_export),re=l,oe=y(t,r.__wbindgen_export),se=l,ie=y(_,r.__wbindgen_export),ae=l,ce=y(o,r.__wbindgen_export),be=l,ue=y(s,r.__wbindgen_export),de=l,fe=y(c,r.__wbindgen_export),ge=l;r.semioSetRuntimeAssets(d,G,L,_e,re,oe,se,ie,ae,ce,be,ue,de,fe,ge);var b=a().getInt32(d+0,!0),g=a().getInt32(d+4,!0);if(g)throw w(b)}finally{r.__wbindgen_add_to_stack_pointer(16)}}function te(){return{__proto__:null,"./framework_os_node_graph_bg.js":{__proto__:null,__wbg_Error_30c8987f7c2ed4e2:function(e,t){const _=Error(f(e,t));return u(_)},__wbg_Window_a07901001eb4269f:function(e){const t=n(e).Window;return u(t)},__wbg_WorkerGlobalScope_d1b9459d53a39f3d:function(e){const t=n(e).WorkerGlobalScope;return u(t)},__wbg___wbindgen_boolean_get_5b446f51afd21013:function(e){const t=n(e),_=typeof t=="boolean"?t:void 0;return h(_)?16777215:_?1:0},__wbg___wbindgen_debug_string_4687d8d8c2017d52:function(e,t){const _=E(n(t)),o=m(_,r.__wbindgen_export,r.__wbindgen_export2),s=l;a().setInt32(e+4,s,!0),a().setInt32(e+0,o,!0)},__wbg___wbindgen_is_function_1f9d30630b8b1d3d:function(e){return typeof n(e)=="function"},__wbg___wbindgen_is_null_e343b7d08827ba72:function(e){return n(e)===null},__wbg___wbindgen_is_undefined_8865fb403f8fe9d8:function(e){return n(e)===void 0},__wbg___wbindgen_number_get_2e0e7dee9f701a71:function(e,t){const _=n(t),o=typeof _=="number"?_:void 0;a().setFloat64(e+8,h(o)?0:o,!0),a().setInt32(e+0,!h(o),!0)},__wbg___wbindgen_rethrow_cb2e88c6b2a16733:function(e){throw w(e)},__wbg___wbindgen_string_get_0380ccaa2f57f0d9:function(e,t){const _=n(t),o=typeof _=="string"?_:void 0;var s=h(o)?0:m(o,r.__wbindgen_export,r.__wbindgen_export2),c=l;a().setInt32(e+4,c,!0),a().setInt32(e+0,s,!0)},__wbg___wbindgen_throw_41e9ee4f547fc59a:function(e,t){throw new Error(f(e,t))},__wbg__wbg_cb_unref_dcc1a90847f04c41:function(e){n(e)._wbg_cb_unref()},__wbg_arc_03f7717b2e38682a:function(){return p(function(e,t,_,o,s,c){n(e).arc(t,_,o,s,c)},arguments)},__wbg_beginComputePass_705eb14eefc2b94e:function(e,t){const _=n(e).beginComputePass(n(t));return u(_)},__wbg_beginPath_8598d895c13f1c86:function(e){n(e).beginPath()},__wbg_beginRenderPass_10e1d8bb36f2f74e:function(){return p(function(e,t){const _=n(e).beginRenderPass(n(t));return u(_)},arguments)},__wbg_bezierCurveTo_4e6afc9957d235e6:function(e,t,_,o,s,c,b){n(e).bezierCurveTo(t,_,o,s,c,b)},__wbg_call_1875a20c43a36133:function(){return p(function(e,t,_,o){const s=n(e).call(n(t),n(_),n(o));return u(s)},arguments)},__wbg_call_187d372bd5fdd4aa:function(){return p(function(e,t,_){const o=n(e).call(n(t),n(_));return u(o)},arguments)},__wbg_call_6137034ef55c9d0f:function(){return p(function(e,t){const _=n(e).call(n(t));return u(_)},arguments)},__wbg_clearBuffer_700f6bba0d974e6c:function(e,t,_){n(e).clearBuffer(n(t),_)},__wbg_clearBuffer_b67061873f997b6a:function(e,t,_,o){n(e).clearBuffer(n(t),_,o)},__wbg_clearRect_a5e36505218c247a:function(e,t,_,o,s){n(e).clearRect(t,_,o,s)},__wbg_clip_cd9b9f26b452c3c3:function(e,t){n(e).clip(N[t])},__wbg_closePath_355eb6da179dd9c2:function(e){n(e).closePath()},__wbg_configure_3d64c677c7d68a15:function(){return p(function(e,t){n(e).configure(n(t))},arguments)},__wbg_copyBufferToBuffer_8bb974c7f9c5f4dc:function(){return p(function(e,t,_,o,s){n(e).copyBufferToBuffer(n(t),_,n(o),s)},arguments)},__wbg_copyBufferToBuffer_8fe240a0000c9e22:function(){return p(function(e,t,_,o,s,c){n(e).copyBufferToBuffer(n(t),_,n(o),s,c)},arguments)},__wbg_copyTextureToTexture_1be188df1e535c0a:function(){return p(function(e,t,_,o){n(e).copyTextureToTexture(n(t),n(_),n(o))},arguments)},__wbg_createBindGroupLayout_9ea1a44942aaf13e:function(){return p(function(e,t){const _=n(e).createBindGroupLayout(n(t));return u(_)},arguments)},__wbg_createBindGroup_2320df4db188406c:function(e,t){const _=n(e).createBindGroup(n(t));return u(_)},__wbg_createBuffer_2f08c0205e04efca:function(){return p(function(e,t){const _=n(e).createBuffer(n(t));return u(_)},arguments)},__wbg_createCommandEncoder_cd88faca35d9ed68:function(e,t){const _=n(e).createCommandEncoder(n(t));return u(_)},__wbg_createComputePipeline_3e135ff73c8fc483:function(e,t){const _=n(e).createComputePipeline(n(t));return u(_)},__wbg_createElement_74049073a11f9c31:function(){return p(function(e,t,_){const o=n(e).createElement(f(t,_));return u(o)},arguments)},__wbg_createPipelineLayout_7a186f2e9bf0d605:function(e,t){const _=n(e).createPipelineLayout(n(t));return u(_)},__wbg_createRenderPipeline_f48187ba9f7701e8:function(){return p(function(e,t){const _=n(e).createRenderPipeline(n(t));return u(_)},arguments)},__wbg_createSampler_248bd67c920af37d:function(e,t){const _=n(e).createSampler(n(t));return u(_)},__wbg_createShaderModule_53701de4fb271c90:function(e,t){const _=n(e).createShaderModule(n(t));return u(_)},__wbg_createTexture_9e76b80a2dc0d12e:function(){return p(function(e,t){const _=n(e).createTexture(n(t));return u(_)},arguments)},__wbg_createView_cc96b5bdd3d5bf5e:function(){return p(function(e,t){const _=n(e).createView(n(t));return u(_)},arguments)},__wbg_dispatchWorkgroupsIndirect_07e3b56efd02764b:function(e,t,_){n(e).dispatchWorkgroupsIndirect(n(t),_)},__wbg_dispatchWorkgroups_0cf298d736b85a78:function(e,t,_,o){n(e).dispatchWorkgroups(t>>>0,_>>>0,o>>>0)},__wbg_document_9854e03c05fc8834:function(e){const t=n(e).document;return h(t)?0:u(t)},__wbg_drawImage_93d4867540340235:function(){return p(function(e,t,_,o){n(e).drawImage(n(t),_,o)},arguments)},__wbg_draw_ad0811de56a2d768:function(e,t,_,o,s){n(e).draw(t>>>0,_>>>0,o>>>0,s>>>0)},__wbg_end_414453a89205612c:function(e){n(e).end()},__wbg_end_fb560a3ae8e3624e:function(e){n(e).end()},__wbg_features_4ce861c12227aa47:function(e){const t=n(e).features;return u(t)},__wbg_fillRect_0ef59adb9acb7d06:function(e,t,_,o,s){n(e).fillRect(t,_,o,s)},__wbg_fill_d8052451087d2a4c:function(e,t){n(e).fill(N[t])},__wbg_finish_087cb89c65c06eb1:function(e){const t=n(e).finish();return u(t)},__wbg_finish_cfaeede3baf55be1:function(e,t){const _=n(e).finish(n(t));return u(_)},__wbg_getContext_635e36719cad2623:function(){return p(function(e,t,_){const o=n(e).getContext(f(t,_));return h(o)?0:u(o)},arguments)},__wbg_getContext_e567868594d2e0c6:function(){return p(function(e,t,_){const o=n(e).getContext(f(t,_));return h(o)?0:u(o)},arguments)},__wbg_getCurrentTexture_51975ae7185fd15f:function(){return p(function(e){const t=n(e).getCurrentTexture();return u(t)},arguments)},__wbg_getPreferredCanvasFormat_1b8495aeb1d11ab1:function(e){const t=n(e).getPreferredCanvasFormat();return(v.indexOf(t)+1||96)-1},__wbg_get_31af05bd4842a84f:function(){return p(function(e,t){const _=Reflect.get(n(e),n(t));return u(_)},arguments)},__wbg_get_fd12a9100976c296:function(e,t){const _=n(e)[t>>>0];return h(_)?0:u(_)},__wbg_globalAlpha_9ac73c8e4c5a15ad:function(e){return n(e).globalAlpha},__wbg_gpu_a7c12045c25d009a:function(e){const t=n(e).gpu;return u(t)},__wbg_has_b5a46804dc5e62bd:function(e,t,_){return n(e).has(f(t,_))},__wbg_height_fc97e1a0c2e7331f:function(e){return n(e).height},__wbg_instanceof_CanvasRenderingContext2d_769208c72dcbf5e6:function(e){let t;try{t=n(e)instanceof CanvasRenderingContext2D}catch{t=!1}return t},__wbg_instanceof_GpuAdapter_fc7b89fc546de0bc:function(e){let t;try{t=n(e)instanceof GPUAdapter}catch{t=!1}return t},__wbg_instanceof_GpuCanvasContext_1a39fd0621603553:function(e){let t;try{t=n(e)instanceof GPUCanvasContext}catch{t=!1}return t},__wbg_instanceof_HtmlCanvasElement_0a30c11fbbf41841:function(e){let t;try{t=n(e)instanceof HTMLCanvasElement}catch{t=!1}return t},__wbg_instanceof_Window_82d71df4eddf88bc:function(e){let t;try{t=n(e)instanceof Window}catch{t=!1}return t},__wbg_kernelhost_new:function(e){const t=O.__wrap(e);return u(t)},__wbg_label_47480289cc2bce71:function(e,t){const _=n(t).label,o=m(_,r.__wbindgen_export,r.__wbindgen_export2),s=l;a().setInt32(e+4,s,!0),a().setInt32(e+0,o,!0)},__wbg_lineTo_63fac7d60279d95e:function(e,t,_){n(e).lineTo(t,_)},__wbg_mapAsync_bb0029907dd91181:function(e,t,_,o){const s=n(e).mapAsync(t>>>0,_,o);return u(s)},__wbg_moveTo_037e3deefec91ae1:function(e,t,_){n(e).moveTo(t,_)},__wbg_navigator_2156486643462a87:function(e){const t=n(e).navigator;return u(t)},__wbg_navigator_c9bce48d4b578c9c:function(e){const t=n(e).navigator;return u(t)},__wbg_new_617a8cdb8bb1130e:function(){const e=new Object;return u(e)},__wbg_new_ee2291f50781bf1d:function(){const e=new Array;return u(e)},__wbg_new_typed_b01cb72a8af741a3:function(e,t){try{var _={a:e,b:t},o=(c,b)=>{const g=_.a;_.a=0;try{return le(g,_.b,c,b)}finally{_.a=g}};const s=new Promise(o);return u(s)}finally{_.a=0}},__wbg_new_with_u8_clamped_array_and_sh_af3f0dee40638e18:function(){return p(function(e,t,_,o){const s=new ImageData(We(e,t),_>>>0,o>>>0);return u(s)},arguments)},__wbg_now_aa4ccb83129e9e55:function(){return Date.now()},__wbg_onSubmittedWorkDone_1460145eecea40ef:function(e){const t=n(e).onSubmittedWorkDone();return u(t)},__wbg_ownerDocument_32ced9dbf52cf8d2:function(e){const t=n(e).ownerDocument;return h(t)?0:u(t)},__wbg_push_2baf45db356cf468:function(e,t){return n(e).push(n(t))},__wbg_putImageData_11570c06086c9e05:function(){return p(function(e,t,_,o){n(e).putImageData(n(t),_,o)},arguments)},__wbg_quadraticCurveTo_4f57843d21c4f90d:function(e,t,_,o,s){n(e).quadraticCurveTo(t,_,o,s)},__wbg_querySelectorAll_6aebfe3df1fb2014:function(){return p(function(e,t,_){const o=n(e).querySelectorAll(f(t,_));return u(o)},arguments)},__wbg_queueMicrotask_9833f9a49df95a49:function(e){const t=n(e).queueMicrotask;return u(t)},__wbg_queueMicrotask_a72f977e97f23c5f:function(e){queueMicrotask(n(e))},__wbg_queue_65d985f3e6d786a6:function(e){const t=n(e).queue;return u(t)},__wbg_rect_c6f60004ffec8f09:function(e,t,_,o,s){n(e).rect(t,_,o,s)},__wbg_requestAdapter_9ff5c9d1ff271165:function(e,t){const _=n(e).requestAdapter(n(t));return u(_)},__wbg_requestDevice_c1c34f88a477e509:function(e,t){const _=n(e).requestDevice(n(t));return u(_)},__wbg_resolve_0076e10020304ede:function(e){const t=Promise.resolve(n(e));return u(t)},__wbg_restore_c93ba7571816b182:function(e){n(e).restore()},__wbg_save_f32554f1747071d1:function(e){n(e).save()},__wbg_setBindGroup_4ba56e1e0d26f244:function(){return p(function(e,t,_,o,s,c,b){n(e).setBindGroup(t>>>0,n(_),Q(o,s),c,b>>>0)},arguments)},__wbg_setBindGroup_6124849cc8547086:function(e,t,_){n(e).setBindGroup(t>>>0,n(_))},__wbg_setBindGroup_79afcff8b9db8be3:function(){return p(function(e,t,_,o,s,c,b){n(e).setBindGroup(t>>>0,n(_),Q(o,s),c,b>>>0)},arguments)},__wbg_setBindGroup_84eb639ac393a9f4:function(e,t,_){n(e).setBindGroup(t>>>0,n(_))},__wbg_setLineDash_9fc0f9169c542b64:function(){return p(function(e,t){n(e).setLineDash(n(t))},arguments)},__wbg_setPipeline_95c76ab8da697fcf:function(e,t){n(e).setPipeline(n(t))},__wbg_setPipeline_bab24dbce96903b9:function(e,t){n(e).setPipeline(n(t))},__wbg_setTransform_fa787a8f0adc1ade:function(){return p(function(e,t,_,o,s,c,b){n(e).setTransform(t,_,o,s,c,b)},arguments)},__wbg_set_145a351398b48c65:function(){return p(function(e,t,_){return Reflect.set(n(e),n(t),n(_))},arguments)},__wbg_set_a_5f6e488475272136:function(e,t){n(e).a=t},__wbg_set_access_091f317905cd76a5:function(e,t){n(e).access=Te[t]},__wbg_set_address_mode_u_a37cf1035585c638:function(e,t){n(e).addressModeU=W[t]},__wbg_set_address_mode_v_8ac049e029caef76:function(e,t){n(e).addressModeV=W[t]},__wbg_set_address_mode_w_eb9260ee11729e92:function(e,t){n(e).addressModeW=W[t]},__wbg_set_alpha_aa2e606e9e647b21:function(e,t){n(e).alpha=n(t)},__wbg_set_alpha_mode_92402195b3ae1ee7:function(e,t){n(e).alphaMode=ye[t]},__wbg_set_alpha_to_coverage_enabled_b4ce9c3f7f8b7ad7:function(e,t){n(e).alphaToCoverageEnabled=t!==0},__wbg_set_array_layer_count_daec613068108a9d:function(e,t){n(e).arrayLayerCount=t>>>0},__wbg_set_array_stride_c2c009eabc18b5f6:function(e,t){n(e).arrayStride=t},__wbg_set_aspect_77332ac136ee94eb:function(e,t){n(e).aspect=H[t]},__wbg_set_aspect_a823a14d00d42d37:function(e,t){n(e).aspect=H[t]},__wbg_set_attributes_05f9117fd32ca606:function(e,t){n(e).attributes=n(t)},__wbg_set_b_688365d692bba214:function(e,t){n(e).b=t},__wbg_set_base_array_layer_cc6c68d233489c4b:function(e,t){n(e).baseArrayLayer=t>>>0},__wbg_set_base_mip_level_e07a3efe9006d5ea:function(e,t){n(e).baseMipLevel=t>>>0},__wbg_set_beginning_of_pass_write_index_27be5b0b35ec3de0:function(e,t){n(e).beginningOfPassWriteIndex=t>>>0},__wbg_set_beginning_of_pass_write_index_c12e7856ee670800:function(e,t){n(e).beginningOfPassWriteIndex=t>>>0},__wbg_set_bind_group_layouts_5325d038771af328:function(e,t){n(e).bindGroupLayouts=n(t)},__wbg_set_binding_b6b0fe5c281b8c69:function(e,t){n(e).binding=t>>>0},__wbg_set_binding_f3c188a8cd21455b:function(e,t){n(e).binding=t>>>0},__wbg_set_blend_8d6e9c08b5702a09:function(e,t){n(e).blend=n(t)},__wbg_set_buffer_55f096330c8912b4:function(e,t){n(e).buffer=n(t)},__wbg_set_buffer_e89095a9f0cafad3:function(e,t){n(e).buffer=n(t)},__wbg_set_buffers_85a7238f4ef28ab4:function(e,t){n(e).buffers=n(t)},__wbg_set_bytes_per_row_91681ca78d744888:function(e,t){n(e).bytesPerRow=t>>>0},__wbg_set_clear_value_642701f928a5ccb3:function(e,t){n(e).clearValue=n(t)},__wbg_set_code_56e2d45ec1ff6c2d:function(e,t,_){n(e).code=f(t,_)},__wbg_set_color_attachments_abe67f6631926e28:function(e,t){n(e).colorAttachments=n(t)},__wbg_set_color_bc393d7efc3c8594:function(e,t){n(e).color=n(t)},__wbg_set_compare_1509dc1a5420943f:function(e,t){n(e).compare=M[t]},__wbg_set_compare_42211fbf15e3b850:function(e,t){n(e).compare=M[t]},__wbg_set_compute_5a859e405c9eb6c6:function(e,t){n(e).compute=n(t)},__wbg_set_count_26a934d1cd07d080:function(e,t){n(e).count=t>>>0},__wbg_set_cull_mode_9d466c1ab414cac8:function(e,t){n(e).cullMode=xe[t]},__wbg_set_depth_bias_428c9340b0fd937b:function(e,t){n(e).depthBias=t},__wbg_set_depth_bias_clamp_f009599ca67fa30c:function(e,t){n(e).depthBiasClamp=t},__wbg_set_depth_bias_slope_scale_7125880b4cb7a951:function(e,t){n(e).depthBiasSlopeScale=t},__wbg_set_depth_clear_value_442bf492734f63b6:function(e,t){n(e).depthClearValue=t},__wbg_set_depth_compare_30e9ea552da12fe2:function(e,t){n(e).depthCompare=M[t]},__wbg_set_depth_fail_op_5e42dc3e4c382951:function(e,t){n(e).depthFailOp=R[t]},__wbg_set_depth_load_op_34d430b74bb36d91:function(e,t){n(e).depthLoadOp=B[t]},__wbg_set_depth_or_array_layers_4bbbeadacb393f02:function(e,t){n(e).depthOrArrayLayers=t>>>0},__wbg_set_depth_read_only_138a11b10c731094:function(e,t){n(e).depthReadOnly=t!==0},__wbg_set_depth_stencil_1bd50dbc450c8650:function(e,t){n(e).depthStencil=n(t)},__wbg_set_depth_stencil_attachment_1ee0d93bc3273369:function(e,t){n(e).depthStencilAttachment=n(t)},__wbg_set_depth_store_op_0ea0a215313dbda7:function(e,t){n(e).depthStoreOp=J[t]},__wbg_set_depth_write_enabled_64c2e7f6fa4b6b7b:function(e,t){n(e).depthWriteEnabled=t!==0},__wbg_set_device_0d774b66e7288f72:function(e,t){n(e).device=n(t)},__wbg_set_dimension_174ad7e2fb67fb4e:function(e,t){n(e).dimension=D[t]},__wbg_set_dimension_36e13ccecae5af4b:function(e,t){n(e).dimension=Fe[t]},__wbg_set_dst_factor_1ed75271a89a711e:function(e,t){n(e).dstFactor=V[t]},__wbg_set_end_of_pass_write_index_e8f52fc08bc0603e:function(e,t){n(e).endOfPassWriteIndex=t>>>0},__wbg_set_end_of_pass_write_index_f4ab90c5743df805:function(e,t){n(e).endOfPassWriteIndex=t>>>0},__wbg_set_entries_3017e6132f938c6e:function(e,t){n(e).entries=n(t)},__wbg_set_entries_fc76ca4d7da6a709:function(e,t){n(e).entries=n(t)},__wbg_set_entry_point_4443daff87d82ef1:function(e,t,_){n(e).entryPoint=f(t,_)},__wbg_set_entry_point_6fec5723cc790927:function(e,t,_){n(e).entryPoint=f(t,_)},__wbg_set_entry_point_8db3b6d103e3b865:function(e,t,_){n(e).entryPoint=f(t,_)},__wbg_set_external_texture_825fe2bc7a0c0603:function(e,t){n(e).externalTexture=n(t)},__wbg_set_fail_op_77ab26c98f847b65:function(e,t){n(e).failOp=R[t]},__wbg_set_fillStyle_a2961b4d44e572af:function(e,t,_){n(e).fillStyle=f(t,_)},__wbg_set_format_1786adb7bc74c7c9:function(e,t){n(e).format=v[t]},__wbg_set_format_6606f5c1fba6f459:function(e,t){n(e).format=Pe[t]},__wbg_set_format_90860b0321868db4:function(e,t){n(e).format=v[t]},__wbg_set_format_abf7a1bc5425c56a:function(e,t){n(e).format=v[t]},__wbg_set_format_d347899cd860709c:function(e,t){n(e).format=v[t]},__wbg_set_format_e9d4b1475bb3bd3b:function(e,t){n(e).format=v[t]},__wbg_set_format_f9341112e43ea182:function(e,t){n(e).format=v[t]},__wbg_set_fragment_1a595620425637e1:function(e,t){n(e).fragment=n(t)},__wbg_set_front_face_50cdf4eb61504a46:function(e,t){n(e).frontFace=ve[t]},__wbg_set_g_d4d1d77cf8fdd362:function(e,t){n(e).g=t},__wbg_set_globalAlpha_ae4b85201dda64c5:function(e,t){n(e).globalAlpha=t},__wbg_set_globalCompositeOperation_8d071d7528280f24:function(){return p(function(e,t,_){n(e).globalCompositeOperation=f(t,_)},arguments)},__wbg_set_has_dynamic_offset_7d30014fdbfe90c5:function(e,t){n(e).hasDynamicOffset=t!==0},__wbg_set_height_c9789c1c77eaedff:function(e,t){n(e).height=t>>>0},__wbg_set_height_e8b5483b8c117d5e:function(e,t){n(e).height=t>>>0},__wbg_set_height_fde391767df1ce27:function(e,t){n(e).height=t>>>0},__wbg_set_label_03d2396d4655a3e1:function(e,t,_){n(e).label=f(t,_)},__wbg_set_label_0c1bd0e976cf0a9a:function(e,t,_){n(e).label=f(t,_)},__wbg_set_label_1175a3329a06e52b:function(e,t,_){n(e).label=f(t,_)},__wbg_set_label_2d2227f4d5991e50:function(e,t,_){n(e).label=f(t,_)},__wbg_set_label_2f592bd1be3db6b3:function(e,t,_){n(e).label=f(t,_)},__wbg_set_label_4a1dd4244f80abc9:function(e,t,_){n(e).label=f(t,_)},__wbg_set_label_8b0da33fd11b2572:function(e,t,_){n(e).label=f(t,_)},__wbg_set_label_8fd860a36d2c7b74:function(e,t,_){n(e).label=f(t,_)},__wbg_set_label_bae57fb9f24fde5c:function(e,t,_){n(e).label=f(t,_)},__wbg_set_label_be45aed56e4b9fee:function(e,t,_){n(e).label=f(t,_)},__wbg_set_label_c47c451211e2f6d2:function(e,t,_){n(e).label=f(t,_)},__wbg_set_label_cd567b7b35838e4c:function(e,t,_){n(e).label=f(t,_)},__wbg_set_label_d1c24b5a7a3ac31d:function(e,t,_){n(e).label=f(t,_)},__wbg_set_label_dcd98efbb9370da8:function(e,t,_){n(e).label=f(t,_)},__wbg_set_label_f92ae11c77d74198:function(e,t,_){n(e).label=f(t,_)},__wbg_set_layout_19e558a0fa724e95:function(e,t){n(e).layout=n(t)},__wbg_set_layout_7c5ba5bdcde8a0f0:function(e,t){n(e).layout=n(t)},__wbg_set_layout_eeef59714f5bf48b:function(e,t){n(e).layout=n(t)},__wbg_set_lineCap_c9b7bdd3b7f5ce74:function(e,t,_){n(e).lineCap=f(t,_)},__wbg_set_lineDashOffset_18a92ebe34cd9fa3:function(e,t){n(e).lineDashOffset=t},__wbg_set_lineJoin_c1780f2096e6f970:function(e,t,_){n(e).lineJoin=f(t,_)},__wbg_set_lineWidth_cc15473552c60c9c:function(e,t){n(e).lineWidth=t},__wbg_set_load_op_56844f51434037bf:function(e,t){n(e).loadOp=B[t]},__wbg_set_lod_max_clamp_3f157633f32c9f94:function(e,t){n(e).lodMaxClamp=t},__wbg_set_lod_min_clamp_7e246c739fb1a854:function(e,t){n(e).lodMinClamp=t},__wbg_set_mag_filter_69d846b974d4bcc0:function(e,t){n(e).magFilter=$[t]},__wbg_set_mapped_at_creation_48de4735fab51e78:function(e,t){n(e).mappedAtCreation=t!==0},__wbg_set_mask_0c49a66362fc0079:function(e,t){n(e).mask=t>>>0},__wbg_set_max_anisotropy_3ef0d5bca2336cc7:function(e,t){n(e).maxAnisotropy=t},__wbg_set_min_binding_size_689661b9ed25e083:function(e,t){n(e).minBindingSize=t},__wbg_set_min_filter_fbf2d8d9f503dcd7:function(e,t){n(e).minFilter=$[t]},__wbg_set_mip_level_246db61be15bdd69:function(e,t){n(e).mipLevel=t>>>0},__wbg_set_mip_level_count_72f8bc1f80f7539b:function(e,t){n(e).mipLevelCount=t>>>0},__wbg_set_mip_level_count_b19a0d9192e62d5d:function(e,t){n(e).mipLevelCount=t>>>0},__wbg_set_mipmap_filter_17fd50a3898fd5ff:function(e,t){n(e).mipmapFilter=Ie[t]},__wbg_set_module_08ad08e736d8edbf:function(e,t){n(e).module=n(t)},__wbg_set_module_14e471fdd94c582d:function(e,t){n(e).module=n(t)},__wbg_set_module_9b938909233aed50:function(e,t){n(e).module=n(t)},__wbg_set_multisample_85f073947b782d07:function(e,t){n(e).multisample=n(t)},__wbg_set_multisampled_40505c1381e1c32c:function(e,t){n(e).multisampled=t!==0},__wbg_set_offset_73156b0e0b41d79a:function(e,t){n(e).offset=t},__wbg_set_offset_8d9d9afffa18b591:function(e,t){n(e).offset=t},__wbg_set_offset_a097a8050a3a9a33:function(e,t){n(e).offset=t},__wbg_set_operation_b5862f5a1a143b30:function(e,t){n(e).operation=me[t]},__wbg_set_origin_9b3b0fbe0a5dc469:function(e,t){n(e).origin=n(t)},__wbg_set_pass_op_e9470d1262fb8a8b:function(e,t){n(e).passOp=R[t]},__wbg_set_power_preference_c0d3fa7ce46b1a2e:function(e,t){n(e).powerPreference=Se[t]},__wbg_set_primitive_369241acd17871f1:function(e,t){n(e).primitive=n(t)},__wbg_set_query_set_18679a8580267d5a:function(e,t){n(e).querySet=n(t)},__wbg_set_query_set_f1314b06c84c4b00:function(e,t){n(e).querySet=n(t)},__wbg_set_r_527e5a41c4b1a846:function(e,t){n(e).r=t},__wbg_set_required_features_54918de8185c5fab:function(e,t){n(e).requiredFeatures=n(t)},__wbg_set_required_limits_3b031f66f838f4e3:function(e,t){n(e).requiredLimits=n(t)},__wbg_set_resolve_target_fe76b3f99cf72078:function(e,t){n(e).resolveTarget=n(t)},__wbg_set_resource_fe385d2e3dadaf63:function(e,t){n(e).resource=n(t)},__wbg_set_rows_per_image_d198b7e73a38978b:function(e,t){n(e).rowsPerImage=t>>>0},__wbg_set_sample_count_865e1d19b84e27e6:function(e,t){n(e).sampleCount=t>>>0},__wbg_set_sample_type_7088b1efddce6a69:function(e,t){n(e).sampleType=Oe[t]},__wbg_set_sampler_8c5d7fb1b02058c6:function(e,t){n(e).sampler=n(t)},__wbg_set_shader_location_0ff30a733291a396:function(e,t){n(e).shaderLocation=t>>>0},__wbg_set_size_1e6281b07cd39177:function(e,t){n(e).size=t},__wbg_set_size_41cd9255ca1e4242:function(e,t){n(e).size=t},__wbg_set_size_a61ff22205255d61:function(e,t){n(e).size=n(t)},__wbg_set_src_factor_1c4f755f8676df1b:function(e,t){n(e).srcFactor=V[t]},__wbg_set_stencil_back_6ef4683123b19b25:function(e,t){n(e).stencilBack=n(t)},__wbg_set_stencil_clear_value_10b58f674d0177c2:function(e,t){n(e).stencilClearValue=t>>>0},__wbg_set_stencil_front_aeb8580a97e5424b:function(e,t){n(e).stencilFront=n(t)},__wbg_set_stencil_load_op_f20a90a66acd3d8c:function(e,t){n(e).stencilLoadOp=B[t]},__wbg_set_stencil_read_mask_2954f260d47349ea:function(e,t){n(e).stencilReadMask=t>>>0},__wbg_set_stencil_read_only_fb489d191b6d969b:function(e,t){n(e).stencilReadOnly=t!==0},__wbg_set_stencil_store_op_477c4cf6422dfa3f:function(e,t){n(e).stencilStoreOp=J[t]},__wbg_set_stencil_write_mask_3f8e9b3781814a95:function(e,t){n(e).stencilWriteMask=t>>>0},__wbg_set_step_mode_a35aef328761c452:function(e,t){n(e).stepMode=Ge[t]},__wbg_set_storage_texture_ab9eed9786337ef0:function(e,t){n(e).storageTexture=n(t)},__wbg_set_store_op_caeede4654b3d847:function(e,t){n(e).storeOp=J[t]},__wbg_set_strip_index_format_0cd0510e166c4ec4:function(e,t){n(e).stripIndexFormat=ke[t]},__wbg_set_strokeStyle_d51608fa918b53d4:function(e,t,_){n(e).strokeStyle=f(t,_)},__wbg_set_targets_6b0b3bdd87f35668:function(e,t){n(e).targets=n(t)},__wbg_set_texture_16d2be474ce6ad0c:function(e,t){n(e).texture=n(t)},__wbg_set_texture_e25a73da75cf5808:function(e,t){n(e).texture=n(t)},__wbg_set_timestamp_writes_26336a2ad72cdcaf:function(e,t){n(e).timestampWrites=n(t)},__wbg_set_timestamp_writes_c552d52fbb417005:function(e,t){n(e).timestampWrites=n(t)},__wbg_set_topology_beefb3aca0612b00:function(e,t){n(e).topology=Ce[t]},__wbg_set_type_38961e08504ca674:function(e,t){n(e).type=he[t]},__wbg_set_type_c1eebc19f8a6aeb9:function(e,t){n(e).type=Ae[t]},__wbg_set_unclipped_depth_5a4f7eb57fe006b2:function(e,t){n(e).unclippedDepth=t!==0},__wbg_set_usage_7f0dda8309469b1c:function(e,t){n(e).usage=t>>>0},__wbg_set_usage_7fa9cd18d1104aca:function(e,t){n(e).usage=t>>>0},__wbg_set_usage_908213a4d4bb8bde:function(e,t){n(e).usage=t>>>0},__wbg_set_usage_ae014e77ff77ce06:function(e,t){n(e).usage=t>>>0},__wbg_set_vertex_a4951dd9a7a4ed54:function(e,t){n(e).vertex=n(t)},__wbg_set_view_bdeab150b5f0768c:function(e,t){n(e).view=n(t)},__wbg_set_view_dbd0294573f64d05:function(e,t){n(e).view=n(t)},__wbg_set_view_dimension_263387976511ebc9:function(e,t){n(e).viewDimension=D[t]},__wbg_set_view_dimension_3ed01b237e85826f:function(e,t){n(e).viewDimension=D[t]},__wbg_set_view_formats_bab284fc81b40e70:function(e,t){n(e).viewFormats=n(t)},__wbg_set_view_formats_fe531a043efb71fa:function(e,t){n(e).viewFormats=n(t)},__wbg_set_visibility_1bca121a89accba5:function(e,t){n(e).visibility=t>>>0},__wbg_set_width_0ca908d167690992:function(e,t){n(e).width=t>>>0},__wbg_set_width_1a5e2e86fa5bdcd8:function(e,t){n(e).width=t>>>0},__wbg_set_width_b0e1267db4b196b5:function(e,t){n(e).width=t>>>0},__wbg_set_write_mask_144b25e2bd909124:function(e,t){n(e).writeMask=t>>>0},__wbg_set_x_56f0c2c08a62725c:function(e,t){n(e).x=t>>>0},__wbg_set_y_04fb8ce84735b4e1:function(e,t){n(e).y=t>>>0},__wbg_set_z_a51316db27a4941e:function(e,t){n(e).z=t>>>0},__wbg_static_accessor_GLOBAL_266715b9d96ba635:function(){const e=typeof global>"u"?null:global;return h(e)?0:u(e)},__wbg_static_accessor_GLOBAL_THIS_10fb7dc1ae063179:function(){const e=typeof globalThis>"u"?null:globalThis;return h(e)?0:u(e)},__wbg_static_accessor_SELF_0b583911f537483a:function(){const e=typeof self>"u"?null:self;return h(e)?0:u(e)},__wbg_static_accessor_WINDOW_d7f903d1508cbdc4:function(){const e=typeof window>"u"?null:window;return h(e)?0:u(e)},__wbg_strokeRect_c6e73405ca787ae9:function(e,t,_,o,s){n(e).strokeRect(t,_,o,s)},__wbg_stroke_385d731098398489:function(e){n(e).stroke()},__wbg_submit_1290d44bb76ecef4:function(e,t){n(e).submit(n(t))},__wbg_then_4e48da6c0a644c56:function(e,t,_){const o=n(e).then(n(t),n(_));return u(o)},__wbg_then_c949d5a25a4e78f8:function(e,t,_){const o=n(e).then(n(t),n(_));return u(o)},__wbg_then_e71170d78fcf8954:function(e,t){const _=n(e).then(n(t));return u(_)},__wbg_width_3d0dce3d9892e35e:function(e){return n(e).width},__wbg_writeBuffer_b4bdd36178348ca5:function(){return p(function(e,t,_,o,s,c,b){n(e).writeBuffer(n(t),_,z(o,s),c,b)},arguments)},__wbg_writeTexture_b45b69132e46a227:function(){return p(function(e,t,_,o,s,c){n(e).writeTexture(n(t),z(_,o),n(s),n(c))},arguments)},__wbindgen_generic_0000000000000001:function(e,t){const _=ee(e,t,we);return u(_)},__wbindgen_generic_0000000000000002:function(e,t){const _=ee(e,t,pe);return u(_)},__wbindgen_generic_0000000000000003:function(e){return u(e)},__wbindgen_generic_0000000000000004:function(e,t){const _=f(e,t);return u(_)},__wbindgen_generic_0000000000000005:function(e,t){var _=z(e,t).slice();return r.__wbindgen_export5(e,t*1,1),u(_)},__wbindgen_object_clone_ref:function(e){const t=n(e);return u(t)},__wbindgen_object_drop_ref:function(e){w(e)}}}}function we(i,e,t){r.__wasm_bindgen_func_elem_3161(i,e,u(t))}function le(i,e,t,_){r.__wasm_bindgen_func_elem_746(i,e,u(t),u(_))}function pe(i,e,t){try{const s=r.__wbindgen_add_to_stack_pointer(-16);r.__wasm_bindgen_func_elem_744(s,i,e,u(t));var _=a().getInt32(s+0,!0),o=a().getInt32(s+4,!0);if(o)throw w(_)}finally{r.__wbindgen_add_to_stack_pointer(16)}}const N=["nonzero","evenodd"],W=["clamp-to-edge","repeat","mirror-repeat"],V=["zero","one","src","one-minus-src","src-alpha","one-minus-src-alpha","dst","one-minus-dst","dst-alpha","one-minus-dst-alpha","src-alpha-saturated","constant","one-minus-constant","src1","one-minus-src1","src1-alpha","one-minus-src1-alpha"],me=["add","subtract","reverse-subtract","min","max"],he=["uniform","storage","read-only-storage"],ye=["opaque","premultiplied"],M=["never","less","equal","less-equal","greater","not-equal","greater-equal","always"],xe=["none","front","back"],$=["nearest","linear"],ve=["ccw","cw"],ke=["uint16","uint32"],B=["load","clear"],Ie=["nearest","linear"],Se=["low-power","high-performance"],Ce=["point-list","line-list","line-strip","triangle-list","triangle-strip"],Ae=["filtering","non-filtering","comparison"],R=["keep","zero","replace","invert","increment-clamp","decrement-clamp","increment-wrap","decrement-wrap"],Te=["write-only","read-only","read-write"],J=["store","discard"],H=["all","stencil-only","depth-only"],Fe=["1d","2d","3d"],v=["r8unorm","r8snorm","r8uint","r8sint","r16uint","r16sint","r16float","rg8unorm","rg8snorm","rg8uint","rg8sint","r32uint","r32sint","r32float","rg16uint","rg16sint","rg16float","rgba8unorm","rgba8unorm-srgb","rgba8snorm","rgba8uint","rgba8sint","bgra8unorm","bgra8unorm-srgb","rgb9e5ufloat","rgb10a2uint","rgb10a2unorm","rg11b10ufloat","rg32uint","rg32sint","rg32float","rgba16uint","rgba16sint","rgba16float","rgba32uint","rgba32sint","rgba32float","stencil8","depth16unorm","depth24plus","depth24plus-stencil8","depth32float","depth32float-stencil8","bc1-rgba-unorm","bc1-rgba-unorm-srgb","bc2-rgba-unorm","bc2-rgba-unorm-srgb","bc3-rgba-unorm","bc3-rgba-unorm-srgb","bc4-r-unorm","bc4-r-snorm","bc5-rg-unorm","bc5-rg-snorm","bc6h-rgb-ufloat","bc6h-rgb-float","bc7-rgba-unorm","bc7-rgba-unorm-srgb","etc2-rgb8unorm","etc2-rgb8unorm-srgb","etc2-rgb8a1unorm","etc2-rgb8a1unorm-srgb","etc2-rgba8unorm","etc2-rgba8unorm-srgb","eac-r11unorm","eac-r11snorm","eac-rg11unorm","eac-rg11snorm","astc-4x4-unorm","astc-4x4-unorm-srgb","astc-5x4-unorm","astc-5x4-unorm-srgb","astc-5x5-unorm","astc-5x5-unorm-srgb","astc-6x5-unorm","astc-6x5-unorm-srgb","astc-6x6-unorm","astc-6x6-unorm-srgb","astc-8x5-unorm","astc-8x5-unorm-srgb","astc-8x6-unorm","astc-8x6-unorm-srgb","astc-8x8-unorm","astc-8x8-unorm-srgb","astc-10x5-unorm","astc-10x5-unorm-srgb","astc-10x6-unorm","astc-10x6-unorm-srgb","astc-10x8-unorm","astc-10x8-unorm-srgb","astc-10x10-unorm","astc-10x10-unorm-srgb","astc-12x10-unorm","astc-12x10-unorm-srgb","astc-12x12-unorm","astc-12x12-unorm-srgb"],Oe=["float","unfilterable-float","depth","sint","uint"],D=["1d","2d","2d-array","cube","cube-array","3d"],Pe=["uint8","uint8x2","uint8x4","sint8","sint8x2","sint8x4","unorm8","unorm8x2","unorm8x4","snorm8","snorm8x2","snorm8x4","uint16","uint16x2","uint16x4","sint16","sint16x2","sint16x4","unorm16","unorm16x2","unorm16x4","snorm16","snorm16x2","snorm16x4","float16","float16x2","float16x4","float32","float32x2","float32x3","float32x4","uint32","uint32x2","uint32x3","uint32x4","sint32","sint32x2","sint32x3","sint32x4","unorm10-10-10-2","unorm8x4-bgra"],Ge=["vertex","instance"],Z=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(i=>r.__wbg_dagsession_free(i,1)),K=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(i=>r.__wbg_graphsession_free(i,1)),X=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(i=>r.__wbg_kernelhost_free(i,1));function u(i){T===x.length&&x.push(x.length+1);const e=T;return T=x[e],x[e]=i,e}const Y=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(i=>r.__wbindgen_export4(i.a,i.b));function E(i){const e=typeof i;if(e=="number"||e=="boolean"||i==null)return`${i}`;if(e=="string")return`"${i}"`;if(e=="symbol"){const o=i.description;return o==null?"Symbol":`Symbol(${o})`}if(e=="function"){const o=i.name;return typeof o=="string"&&o.length>0?`Function(${o})`:"Function"}if(Array.isArray(i)){const o=i.length;let s="[";o>0&&(s+=E(i[0]));for(let c=1;c<o;c++)s+=", "+E(i[c]);return s+="]",s}const t=/\[object ([^\]]+)\]/.exec(toString.call(i));let _;if(t&&t.length>1)_=t[1];else return toString.call(i);if(_=="Object")try{return"Object("+JSON.stringify(i)+")"}catch{return"Object"}return i instanceof Error?`${i.name}: ${i.message}
${i.stack}`:_}function Le(i){i<1028||(x[i]=T,T=i)}function Q(i,e){return i=i>>>0,Me().subarray(i/4,i/4+e)}function z(i,e){return i=i>>>0,I().subarray(i/1,i/1+e)}function We(i,e){return i=i>>>0,Be().subarray(i/1,i/1+e)}let k=null;function a(){return(k===null||k.buffer.detached===!0||k.buffer.detached===void 0&&k.buffer!==r.memory.buffer)&&(k=new DataView(r.memory.buffer)),k}function f(i,e){return Je(i>>>0,e)}let S=null;function Me(){return(S===null||S.byteLength===0)&&(S=new Uint32Array(r.memory.buffer)),S}let C=null;function I(){return(C===null||C.byteLength===0)&&(C=new Uint8Array(r.memory.buffer)),C}let A=null;function Be(){return(A===null||A.byteLength===0)&&(A=new Uint8ClampedArray(r.memory.buffer)),A}function n(i){return x[i]}function p(i,e){try{return i.apply(this,e)}catch(t){r.__wbindgen_export3(u(t))}}let x=new Array(1024).fill(void 0);x.push(void 0,null,!0,!1);let T=x.length;function h(i){return i==null}function ee(i,e,t){const _={a:i,b:e,cnt:1},o=(...s)=>{_.cnt++;const c=_.a;_.a=0;try{return t(c,_.b,...s)}finally{_.a=c,o._wbg_cb_unref()}};return o._wbg_cb_unref=()=>{--_.cnt===0&&(r.__wbindgen_export4(_.a,_.b),_.a=0,Y.unregister(_))},Y.register(o,_,_),o}function y(i,e){const t=e(i.length*1,1)>>>0;return I().set(i,t/1),l=i.length,t}function m(i,e,t){if(t===void 0){const b=F.encode(i),g=e(b.length,1)>>>0;return I().subarray(g,g+b.length).set(b),l=b.length,g}let _=i.length,o=e(_,1)>>>0;const s=I();let c=0;for(;c<_;c++){const b=i.charCodeAt(c);if(b>127)break;s[o+c]=b}if(c!==_){c!==0&&(i=i.slice(c)),o=t(o,_,_=c+i.length*3,1)>>>0;const b=I().subarray(o+c,o+_),g=F.encodeInto(i,b);c+=g.written,o=t(o,_,c,1)>>>0}return l=c,o}function w(i){const e=n(i);return Le(i),e}let P=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0});P.decode();const Re=2146435072;let q=0;function Je(i,e){return q+=e,q>=Re&&(P=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),P.decode(),q=e),P.decode(I().subarray(i,i+e))}const F=new TextEncoder;"encodeInto"in F||(F.encodeInto=function(i,e){const t=F.encode(i);return e.set(t),{read:i.length,written:t.length}});let l=0,r;function ne(i,e){return r=i.exports,k=null,S=null,C=null,A=null,r.__wbindgen_start(),r}async function De(i,e){if(typeof Response=="function"&&i instanceof Response){if(!i.ok)throw new Error(`failed to fetch Wasm: ${i.status} ${i.statusText} fetching '${i.url}'`);if(typeof WebAssembly.instantiateStreaming=="function")try{return await WebAssembly.instantiateStreaming(i,e)}catch(o){if(t(i.type)&&i.headers.get("Content-Type")!=="application/wasm")console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n",o);else throw o}const _=await i.arrayBuffer();return await WebAssembly.instantiate(_,e)}else{const _=await WebAssembly.instantiate(i,e);return _ instanceof WebAssembly.Instance?{instance:_,module:i}:_}function t(_){switch(_){case"basic":case"cors":case"default":return!0}return!1}}function Ue(i){if(r!==void 0)return r;i!==void 0&&(Object.getPrototypeOf(i)===Object.prototype?{module:i}=i:console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));const e=te();i instanceof WebAssembly.Module||(i=new WebAssembly.Module(i));const t=new WebAssembly.Instance(i,e);return ne(t)}async function je(i){if(r!==void 0)return r;i!==void 0&&(Object.getPrototypeOf(i)===Object.prototype?{module_or_path:i}=i:console.warn("using deprecated parameters for the initialization function; pass a single object instead")),i===void 0&&(i=new URL("/r/80f921de1f7e/assets/asset-BAi2Juxb.wasm",import.meta.url));const e=te();(typeof i=="string"||typeof Request=="function"&&i instanceof Request||typeof URL=="function"&&i instanceof URL)&&(i=fetch(i));const{instance:t,module:_}=await De(await i,e);return ne(t)}export{U as DagSession,j as GraphSession,O as KernelHost,je as default,Ue as initSync,ze as initialize_browser_clock,qe as semioSetEmojiOutlineFace,Ee as semioSetRuntimeAssets};
