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

const ur={PluginCatalogIdV1:{pattern:"^[A-Za-z0-9][A-Za-z0-9._:-]*$"},PluginCatalogTextsV1:{maxItems:128},PluginCatalogTargetV1:{properties:{tags:{maxItems:256,items:{maxLength:256,pattern:"^[a-z0-9]+(-[a-z0-9]+)*$"}}}}},nt={$defs:ur,"x-semio-admission":{maxJsonBytes:2097152,maxEdges:4096,maxWork:65536,maxRows:512,maxDurationMs:3e4,schemes:["http:","https:"]}},fr=Object.freeze(nt["x-semio-admission"]),hr=new RegExp(nt.$defs.PluginCatalogIdV1.pattern,"u"),gt=nt.$defs.PluginCatalogTargetV1.properties.tags,pr=new RegExp(gt.items.pattern,"u"),M=e=>{throw new Error(`plugin-catalog-invalid: ${e}`)};function yo(e,t){const n=fr;for(const[h,f]of[[t.maxBytes,n.maxJsonBytes],[t.maxRows,n.maxRows],[t.maxEdges,n.maxEdges],[t.maxWork,n.maxWork]])if(!Number.isSafeInteger(h)||h<=0||h>f)return M("finite authority");if(typeof t.now!="function"||typeof t.cancelled!="function"||typeof t.progress!="function"||!Number.isFinite(t.deadlineMs))return M("execution authority");const r=t.now();if(!Number.isFinite(r)||t.deadlineMs-r>n.maxDurationMs)return M("deadline authority");let i=0,o=0,a=0;const s=(h=1)=>{if(t.cancelled())return M("cancelled");const f=t.now();if(!Number.isFinite(f)||f>=t.deadlineMs)return M("deadline");if(i+=h,i>t.maxWork)return M("work credits")},c=(h,f,g=f)=>{if(s(),!h||typeof h!="object"||Array.isArray(h))return M("row shape");const S=h,R=Object.keys(S);return R.length>f.length||R.some(T=>!f.includes(T))||g.some(T=>!Object.hasOwn(S,T))?M("row fields"):S},l=(h,f=!1,g=f?256:2048)=>(s(),typeof h!="string"||h.length===0||h.length>g*2?M("string length"):(s(h.length),[...h].length>g||f&&!hr.test(h)?M("string fields"):h)),d=(h,f=!1)=>{if(s(),!Array.isArray(h)||h.length>nt.$defs.PluginCatalogTextsV1.maxItems)return M("edge count");if(o+=h.length,o>t.maxEdges)return M("edge credits");const g=h.map(S=>l(S,f));return new Set(g).size!==g.length?M("duplicate edge"):Object.freeze(g)};s();const u=c(e,["version","targets","hosts","playgrounds"]);if(u.version!==1)return M("version");const v=[u.targets,u.hosts,u.playgrounds];if(v.some(h=>!Array.isArray(h)||h.length>t.maxRows))return M("row count");const p=v.reduce((h,f)=>h+f.length,0);if(p>t.maxRows)return M("row credits");const b=()=>{s(),t.progress({completed:++a,total:p,work:i}),s()},O=new Set,_=new Set,G=u.targets.map(h=>{const f=c(h,["pluginId","wasmOut","moduleUrl","role","dependsOn","contributes","consumes","activationEvents","capabilities","extends","tags"],["pluginId","wasmOut","moduleUrl","role","dependsOn","contributes","consumes","activationEvents","capabilities"]),g=l(f.pluginId,!0),S=l(f.moduleUrl,!1,4096);if(O.has(g))return M("duplicate plugin identity");let R;try{R=new URL(S)}catch{return M("module URL")}if(!n.schemes.includes(R.protocol)||R.username||R.password||!R.hostname||R.pathname.endsWith("/")||R.href!==S||_.has(S))return M("module URL authority");if(f.role!=="plugin"&&f.role!=="extension")return M("role");O.add(g),_.add(S);const T=d(f.dependsOn,!0),D=f.role==="extension"?l(f.extends,!0):void 0;if(f.role==="plugin"&&f.extends!==void 0||D!==void 0&&T[0]!==D)return M("extension parent identity");const x=f.tags===void 0?void 0:d(f.tags);if(x&&(x.length>gt.maxItems||x.some(j=>j.length>gt.items.maxLength||!pr.test(j))))return M("plugin tags");const L=Object.freeze({pluginId:g,moduleUrl:S,wasmOut:l(f.wasmOut),role:f.role,dependsOn:T,capabilities:d(f.capabilities),...D===void 0?{}:{extends:D},contributes:d(f.contributes),consumes:d(f.consumes),activationEvents:d(f.activationEvents),...x===void 0?{}:{tags:x}});return b(),L});for(const h of G)for(const f of h.dependsOn)if(s(),!O.has(f))return M("missing dependency identity");const N=new Set,P=u.hosts.map(h=>{const f=c(h,["pluginId","landingAppId","hostAppId"]),g=l(f.pluginId,!0);if(!O.has(g)||N.has(g))return M("host owner identity");N.add(g);const S=Object.freeze({pluginId:g,landingAppId:l(f.landingAppId,!0),hostAppId:l(f.hostAppId,!0)});return b(),S}),k=new Set,E=u.playgrounds.map(h=>{const f=c(h,["variant","pluginId","guests","aliases","app"],["variant","pluginId","aliases"]),g=l(f.pluginId,!0),S=l(f.variant,!0),R=d(f.aliases),T=f.guests===void 0?void 0:d(f.guests,!0);if(!O.has(g)||T?.some(x=>!O.has(x)))return M("playground owner identity");for(const x of[S,...R]){if(s(),k.has(x)||O.has(x)&&x!==g)return M("ambiguous playground identity");k.add(x)}const D=Object.freeze({pluginId:g,variant:S,aliases:R,...T===void 0?{}:{guests:T},...f.app===void 0?{}:{app:l(f.app)}});return b(),D}),A=Object.freeze({version:1,targets:Object.freeze(G),hosts:Object.freeze(P),playgrounds:Object.freeze(E)});return s(),new TextEncoder().encode(JSON.stringify(A)).byteLength>t.maxBytes?M("byte credits"):(s(),p===0&&(t.progress({completed:0,total:0,work:i}),s()),A)}function wo(e){const t=new Map(e.targets.map(r=>[r.pluginId,r])),n=(r,i)=>{const o=t.get(r);return o?.role===i?o.moduleUrl:M(`module ${r} is absent`)};return Object.freeze({plugins:Object.freeze(e.targets.filter(r=>r.role==="plugin")),extensions:Object.freeze(e.targets.filter(r=>r.role==="extension")),hosts:e.hosts,playgrounds:e.playgrounds,moduleUrl:r=>n(r,"plugin"),extensionModuleUrl:r=>n(r,"extension")})}const mr={DirectTileTemplateV1:{maxLength:4096,pattern:"^https://(?=[^\\s]*\\{z\\})(?=[^\\s]*\\{x\\})(?=[^\\s]*\\{y\\})[^\\s]+$"},TileProxyTransportLimitsV1:{default:{tileBytes:2097152,templateBytes:262144,requestMs:3e4,templateTtlMs:6048e5,zoomCeiling:30,missTtlMs:6e4,errorTtlMs:5e3,negativeEntries:4096,retryAfterMs:3e5,upstreamConcurrency:6,upstreamQueue:1024}}},Rt={definitions:mr},Ke=Object.freeze({...Rt.definitions.TileProxyTransportLimitsV1.default}),gr=new RegExp(Rt.definitions.DirectTileTemplateV1.pattern,"u");function Pt(e){return typeof e=="string"&&e.length<=Rt.definitions.DirectTileTemplateV1.maxLength&&gr.test(e)}function Tt(){let e;try{e=void 0}catch{return{}}if(!e)return{};const t=JSON.parse(e);if(!t||typeof t!="object"||Array.isArray(t))throw new Error("SEMIO_PLAY_PAGE_ORIGINS must be a route map");return Object.freeze(t)}function je(){let e;try{e=void 0}catch{return{}}if(!e)return{};const t=JSON.parse(e);if(!t||typeof t!="object"||Array.isArray(t))throw new Error("SEMIO_DIRECT_ROUTES must be a route map");return Object.freeze(t)}function Lt(e,t=je(),n=xe()){const r=n!=="/"&&e.startsWith(n)?e.slice(n.length-1):e;for(const[i,o]of Object.entries(t)){if(!r.startsWith(`${i}/`))continue;const a=/^\/(\{z\}|\d+)\/(\{x\}|\d+)\/(\{y\}|\d+)\.\w+(?:[?#].*)?$/u.exec(r.slice(i.length));if(a)return{...o,z:a[1],x:a[2],y:a[3]}}}const De=(e,{z:t,x:n,y:r})=>e.replace("{z}",t).replace("{x}",n).replace("{y}",r);function yr(e,t=je(),n=xe()){const r=Lt(e,t,n);return r&&Pt(r.upstream)&&!(Number(r.z)>r.maxZoom)?De(r.upstream,r):void 0}async function wr(e,t,n){const r=await e(t,{cache:n,credentials:"omit",signal:AbortSignal.timeout(Ke.requestMs)});if(!r.ok||!r.body)throw await r.body?.cancel(),new Error(`TileJSON failed: ${r.status}`);const i=r.body.getReader(),o=new TextDecoder;let a="",s=0;for(let l=await i.read();!l.done;l=await i.read()){if(s+=l.value.byteLength,s>Ke.templateBytes)throw await i.cancel(),new Error("TileJSON exceeds its byte budget");a+=o.decode(l.value,{stream:!0})}const c=JSON.parse(a+o.decode()).tiles?.[0];if(!Pt(c))throw new Error("TileJSON names no https {z}/{x}/{y} template");return c}function Gt(e,t){return t?new Promise((n,r)=>{if(t.aborted)return r(t.reason);const i=()=>r(t.reason);t.addEventListener("abort",i,{once:!0}),e.then(n,r).finally(()=>t.removeEventListener("abort",i))}):e}function br(e,t=Date.now){const n=new Map,r=(i,o)=>{let a=n.get(i);a||n.set(i,a={askedAt:0,heldUntil:0});const s=a;return s.template!==o&&s.template!==void 0?Promise.resolve(s.template):s.pending?s.pending:t()<s.heldUntil||o!==void 0&&t()-s.askedAt<Ke.missTtlMs?Promise.resolve(s.template):(s.askedAt=t(),s.pending=wr(e,i,o===void 0?"default":"no-cache").then(c=>s.template=c,()=>(s.heldUntil=t()+Ke.errorTtlMs,s.template)).finally(()=>s.pending=void 0),s.pending)};return async(i,{method:o,signal:a,cache:s})=>{if(Number(i.z)>i.maxZoom)return new Response(null,{status:404});const c={method:o,signal:a,cache:s,credentials:"omit"};if(Pt(i.upstream))return e(De(i.upstream,i),c);const l=await Gt(r(i.upstream),a);if(l===void 0)return new Response(null,{status:503});const d=await e(De(l,i),c);if(d.status!==404&&d.status!==410)return d;const u=await Gt(r(i.upstream,l),a);return u===void 0||u===l?d:(await d.body?.cancel(),e(De(u,i),c))}}function at(e,t,n=!1){let r;try{r=e!==void 0?new URL(".",e):n&&t!==void 0?new URL("../",t):void 0}catch{return"/"}if(r===void 0||r.protocol!=="http:"&&r.protocol!=="https:")return"/";try{return decodeURI(r.pathname)}catch{return r.pathname}}let Ht,Jt="/";const xr="semio-runtime-base",vr="semio-runtime-assets";function xe(){const e=globalThis.document,t=e?.querySelector?.(`meta[name="${xr}"]`)?.getAttribute("content");if(t)return at(new URL(t,e.baseURI).href);const n=e?.baseURI;if(n!==void 0)return n!==Ht&&(Jt=at(n),Ht=n),Jt;let r=!1;try{r=!0}catch{r=!1}return at(void 0,import.meta.url,r)}function kr(e,t,n){const r=n.slice(0,-1);return n==="/"||t===r||t.startsWith(n)?e:`${r}${e}`}function hn(e,t=Tt(),n=xe(),r=je()){if(!e.startsWith("/")||e.startsWith("//"))return e;if(Lt(e,r,n))return yr(e,r,n)??e;const i=e.split(/[?#]/,1)[0];if(/%(?:2f|5c)/iu.test(i))return e;let o;try{o=decodeURIComponent(i)}catch{return e}const a=Object.keys(t).sort((c,l)=>l.length-c.length).find(c=>o===c||o.startsWith(`${c}/`)),s=a===void 0?void 0:t[a];return s===void 0?kr(e,o,n):`${s.replace(/\/$/,"")}${e}`}function pn(e,t){if(!/^[a-z][a-z0-9+.-]*:/i.test(e))return e;let n;try{n=new URL(e)}catch{return}return n.origin===t?`${n.pathname}${n.search}${n.hash}`:void 0}function Xt(e,t,n=Tt(),r=xe(),i=je()){const o=pn(e,t);if(o===void 0)return e;const a=hn(o,n,r,i);return a===o?e:a}const Yt=Symbol.for("semio.publishedPageFetch");function Er(){const e=Tt(),t=globalThis,n=je();if(Object.keys(e).length===0&&Object.keys(n).length===0&&xe()==="/"||typeof t.fetch!="function"||typeof t.location?.origin!="string")return;const r=t;if(r[Yt])return;r[Yt]=!0;const i=t.fetch.bind(t),o=t.location.origin,a=br(i),s=t.document?.querySelector?.(`meta[name="${vr}"]`)?.getAttribute("content");let c;if(s!=null)try{const l=JSON.parse(s);c=Array.isArray(l)?l.filter(d=>typeof d=="string"&&d.startsWith("/")&&!d.startsWith("//")):[]}catch{c=[]}t.fetch=((l,d)=>{const u=typeof Request<"u"&&l instanceof Request?l:void 0,v=(d?.method??u?.method??"GET").toUpperCase();if(v!=="GET"&&v!=="HEAD")return i(l,d);const p=pn(u?.url??String(l),o),b=xe(),O=p===void 0?void 0:Lt(p,n,b);if(O)return a(O,{method:v,signal:d?.signal??u?.signal,cache:d?.cache??u?.cache});let _=c&&p?p.split(/[?#]/u,1)[0]:"";if(_.includes("%"))try{_=decodeURI(_)}catch{}const G=c===void 0||c.some(k=>k.endsWith("/")?_.startsWith(k):_===k)?b:"/";if(u){const k=Xt(u.url,o,e,G,n);return k===u.url?i(u,d):i(new Request(new URL(k,u.url),u),d)}const N=typeof l=="string"?l:l instanceof URL?l.href:"",P=N?Xt(N,o,e,G,n):"";return i(P||l,d)})}Er();const Ir={DeploymentCatalogV1:{properties:{modules:{items:{properties:{pluginId:{type:"string",pattern:"^[a-z0-9]+(?:-[a-z0-9]+)*$(?![\\s\\S])",maxLength:128}}}}}},DeploymentModuleRoutesV1:{properties:{plugin:{const:"/r/80f921de1f7e/🔌️plugin-modules"},extension:{const:"/🧩️extension-modules"}}},PluginModuleIdentityV1:{maxLength:256},PluginModuleDigestV1:{pattern:"^[0-9a-f]{64}$"},TrustedPluginModulePathV1:{maxLength:1024,pattern:"^(?:(?!\\.{1,2}/)[^/\\\\\\u0000-\\u001f\\u007f?#%]+/){0,15}(?!\\.{1,2}$)[^/\\\\\\u0000-\\u001f\\u007f?#%]+$"},TrustedPluginModuleFileV1:{required:["path","byteLength","sha256","blake3"],properties:{byteLength:{maximum:67108864}}},TrustedPluginModuleBundleV1:{required:["schema","pluginId","packageId","version","sourceComponentSha256","sourceDescriptorByteSha256","moduleDirectory","entry","files"],properties:{schema:{const:"semio.os.plugin-module/v1"},moduleDirectory:{maxLength:128,pattern:"^(?!\\.{1,2}$)[^/\\\\\\u0000-\\u001f\\u007f?#%]+$"},files:{minItems:4,maxItems:256}}},TrustedPluginModuleIndexEntryV1:{required:["pluginId","packageId","version","componentSha256","descriptorByteSha256","receiptSha256","dependencies","dialectArtifactKinds","extendsPluginId","bundleSha256","bundleByteLength","entry"],properties:{dependencies:{maxItems:256,items:{required:["pluginId","version"],properties:{version:{description:"The exact version pin from the admitted package descriptor.",type:"string",maxLength:63,pattern:"^=(?:0|[1-9][0-9]{0,19})(?:\\.(?:0|[1-9][0-9]{0,19})){2}(?![\\s\\S])"}}}},dialectArtifactKinds:{maxItems:1024},bundleByteLength:{maximum:65536}}},TrustedPluginModuleIndexV1:{required:["schema","generationId","modules"],properties:{schema:{const:"semio.os.plugin-module-index/v1"},modules:{maxItems:4096}}}},mn={$defs:Ir},Ar="/r/80f921de1f7e/🔌️plugin-modules",Sr="/🧩️extension-modules",$r={plugin:Ar,extension:Sr},Or="string",Rr="^(?![📁📂📄])(?:\\p{Extended_Pictographic}\\uFE0F(?:\\u200D\\p{Extended_Pictographic}\\uFE0F)*|[0-9#*]\\uFE0F\\u20E3)[a-z0-9]+(?:-[a-z0-9]+)*$",Pr=192,Tr={type:Or,pattern:Rr,maxLength:Pr};function Lr(e){if(!e||e.type!=="string"||!Number.isSafeInteger(e.maxLength)||e.maxLength<1)throw new Error("Invalid installation directory schema snapshot");const t=new RegExp(e.pattern,"u"),n=e.maxLength;return r=>{if(typeof r!="string"||r.length>n*2||[...r].length>n||r!==r.normalize("NFC")||!t.test(r))throw new Error("Installation directory requires one explicit non-generic emoji and a portable slug");return r}}const jr=Lr(Tr),Nr=new Intl.Segmenter("und",{granularity:"grapheme"});function gn(e){return jr(e)}function yn(e){return[...Nr.segment(gn(e))][0].segment.replaceAll("️","")}const Mr=mn.$defs.DeploymentCatalogV1,wn=Mr.properties.modules.items.properties.pluginId,_r=new RegExp(wn.pattern,"u");function Br(e){if(!e||typeof e!="object"||Array.isArray(e))throw new Error("Invalid module routes");const t=e,n=mn.$defs.DeploymentModuleRoutesV1.properties;if(Object.keys(t).sort().join(",")!=="extension,plugin"||t.plugin!==n.plugin.const||t.extension!==n.extension.const)throw new Error("Module routes must match their exact schema authority");return Object.freeze({plugin:t.plugin,extension:t.extension})}const bn=Br($r),bo=bn.plugin,xo=bn.extension;function vo(e){if(!e||typeof e!="object"||Array.isArray(e))throw new Error("Invalid module deployment catalog");const t=e;if(Object.keys(t).sort().join(",")!=="modules,version"||t.version!==1||!Array.isArray(t.modules)||t.modules.length>256)throw new Error("Invalid module deployment catalog fields");const n=new Set,r=new Set;return Object.freeze(t.modules.map(i=>{if(!i||typeof i!="object"||Array.isArray(i)||Object.keys(i).sort().join(",")!=="directoryName,pluginId")throw new Error("Invalid module deployment row");if(typeof i.pluginId!="string"||i.pluginId.length>wn.maxLength||!_r.test(i.pluginId))throw new Error("Invalid public module identity");const o=gn(i.directoryName),a=yn(o);if(n.has(i.pluginId)||r.has(a))throw new Error("Duplicate module identity or sibling emoji");return n.add(i.pluginId),r.add(a),Object.freeze({pluginId:i.pluginId,directoryName:o})}))}const ko="🌉️bridge.js",Eo="🪞️vendor";function Io(e,t){const n=t.filter(i=>i.pluginId===e);if(n.length!==1)throw new Error(`Expected one declared module directory for ${JSON.stringify(e)}`);const r=n[0];return yn(r.directoryName),r.directoryName}const Cr="modulepreload",Dr=function(e){return"/"+e},Qt={},Ao=function(t,n,r){let i=Promise.resolve();if(n&&n.length>0){let a=function(l){return Promise.all(l.map(d=>Promise.resolve(d).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};document.getElementsByTagName("link");const s=document.querySelector("meta[property=csp-nonce]"),c=s?.nonce||s?.getAttribute("nonce");i=a(n.map(l=>{if(l=Dr(l),l in Qt)return;Qt[l]=!0;const d=l.endsWith(".css"),u=d?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${l}"]${u}`))return;const v=document.createElement("link");if(v.rel=d?"stylesheet":Cr,d||(v.as="script"),v.crossOrigin="",v.href=l,c&&v.setAttribute("nonce",c),document.head.appendChild(v),d)return new Promise((p,b)=>{v.addEventListener("load",p),v.addEventListener("error",()=>b(Error(`Unable to preload CSS for ${l}`)))})}))}function o(a){const s=new Event("vite:preloadError",{cancelable:!0});if(s.payload=a,window.dispatchEvent(s),!s.defaultPrevented)throw a}return i.then(a=>{for(const s of a||[])s.status==="rejected"&&o(s.reason);return t().catch(o)})};function xn(e,t){if(e===null||typeof e!="object"||Array.isArray(e))throw new Error("Artifact reference value must be an object");const n=e;if(Object.keys(n).length!==t.length||t.some(r=>!Object.hasOwn(n,r)))throw new Error("Artifact reference fields do not match");return n}function yt(e){const t=xn(e,["artifactKind","standard","subset"]);if(typeof t.artifactKind!="string"||typeof t.standard!="string"||typeof t.subset!="string")throw new Error("artifact dialect components must be strings");return{artifactKind:t.artifactKind,standard:t.standard,subset:t.subset}}function So(e){const t=xn(e,["artifactId","dialect"]);if(typeof t.artifactId!="string")throw new Error("artifact identifier must be a string");return{artifactId:t.artifactId,dialect:yt(t.dialect)}}const vn=1779033703,kn=3144134277,En=1013904242,In=2773480762,Be=new Uint32Array([vn,kn,En,In,1359893119,2600822924,528734635,1541459225]),Ur=1,Zt=2,en=4,Fr=8,zr=1024,se=64,Vr=32,qr=54,Wr=(()=>{const e=[2,6,3,10,7,0,4,13,1,11,12,5,9,14,15,8],t=new Uint8Array(112);let n=Array.from({length:16},(r,i)=>i);for(let r=0;r<7;r++)t.set(n,r*16),n=e.map(i=>n[i]);return t})(),ct=new Uint8Array(new Uint32Array([1]).buffer)[0]===1;function ke(e,t,n,r,i,o,a,s,c,l){const d=e[t],u=e[t+1],v=e[t+2],p=e[t+3],b=e[t+4],O=e[t+5],_=e[t+6],G=e[t+7];let N=d,P=u,k=v,E=p,A=b,h=O,f=_,g=G,S=vn,R=kn,T=En,D=In,x=i|0,L=Math.floor(i/4294967296)|0,j=o,B=a;const F=Wr;for(let C=0;C<112;C+=16)N=N+A+n[r+F[C]]|0,x^=N,x=x>>>16|x<<16,S=S+x|0,A^=S,A=A>>>12|A<<20,N=N+A+n[r+F[C+1]]|0,x^=N,x=x>>>8|x<<24,S=S+x|0,A^=S,A=A>>>7|A<<25,P=P+h+n[r+F[C+2]]|0,L^=P,L=L>>>16|L<<16,R=R+L|0,h^=R,h=h>>>12|h<<20,P=P+h+n[r+F[C+3]]|0,L^=P,L=L>>>8|L<<24,R=R+L|0,h^=R,h=h>>>7|h<<25,k=k+f+n[r+F[C+4]]|0,j^=k,j=j>>>16|j<<16,T=T+j|0,f^=T,f=f>>>12|f<<20,k=k+f+n[r+F[C+5]]|0,j^=k,j=j>>>8|j<<24,T=T+j|0,f^=T,f=f>>>7|f<<25,E=E+g+n[r+F[C+6]]|0,B^=E,B=B>>>16|B<<16,D=D+B|0,g^=D,g=g>>>12|g<<20,E=E+g+n[r+F[C+7]]|0,B^=E,B=B>>>8|B<<24,D=D+B|0,g^=D,g=g>>>7|g<<25,N=N+h+n[r+F[C+8]]|0,B^=N,B=B>>>16|B<<16,T=T+B|0,h^=T,h=h>>>12|h<<20,N=N+h+n[r+F[C+9]]|0,B^=N,B=B>>>8|B<<24,T=T+B|0,h^=T,h=h>>>7|h<<25,P=P+f+n[r+F[C+10]]|0,x^=P,x=x>>>16|x<<16,D=D+x|0,f^=D,f=f>>>12|f<<20,P=P+f+n[r+F[C+11]]|0,x^=P,x=x>>>8|x<<24,D=D+x|0,f^=D,f=f>>>7|f<<25,k=k+g+n[r+F[C+12]]|0,L^=k,L=L>>>16|L<<16,S=S+L|0,g^=S,g=g>>>12|g<<20,k=k+g+n[r+F[C+13]]|0,L^=k,L=L>>>8|L<<24,S=S+L|0,g^=S,g=g>>>7|g<<25,E=E+A+n[r+F[C+14]]|0,j^=E,j=j>>>16|j<<16,R=R+j|0,A^=R,A=A>>>12|A<<20,E=E+A+n[r+F[C+15]]|0,j^=E,j=j>>>8|j<<24,R=R+j|0,A^=R,A=A>>>7|A<<25;s[c]=N^S,s[c+1]=P^R,s[c+2]=k^T,s[c+3]=E^D,s[c+4]=A^x,s[c+5]=h^L,s[c+6]=f^j,s[c+7]=g^B,l&&(s[c+8]=S^d,s[c+9]=R^u,s[c+10]=T^v,s[c+11]=D^p,s[c+12]=x^b,s[c+13]=L^O,s[c+14]=j^_,s[c+15]=B^G)}class Kr{cv=Be.slice();chunkCounter=0;blocksCompressed=0;block=new Uint8Array(se);blockWords=new Uint32Array(this.block.buffer);blockLen=0;stack=new Uint32Array(qr*8);stackLen=0;aligned=new Uint32Array(zr/4);parent=new Uint32Array(16);startFlag(){return this.blocksCompressed===0?Ur:0}loadBlockWords(){if(!ct){const t=this.block;for(let n=0;n<16;n++)this.blockWords[n]=t[n*4]|t[n*4+1]<<8|t[n*4+2]<<16|t[n*4+3]<<24}return this.blockWords}pushChunk(){let t=this.chunkCounter+1;const n=this.stack,r=this.parent,i=this.cv;for(;(t&1)===0;)this.stackLen--,r.set(n.subarray(this.stackLen*8,this.stackLen*8+8),0),r.set(i,8),ke(Be,0,r,0,0,se,en,i,0,!1),t=Math.floor(t/2);n.set(i,this.stackLen*8),this.stackLen++,i.set(Be),this.chunkCounter++,this.blocksCompressed=0}update(t){let n=0;const r=t.length,i=ct&&(t.byteOffset&3)===0?new Uint32Array(t.buffer,t.byteOffset,r>>>2):null;for(;n<r;){if(this.blockLen===se){const a=this.startFlag()|(this.blocksCompressed===15?Zt:0);ke(this.cv,0,this.loadBlockWords(),0,this.chunkCounter,se,a,this.cv,0,!1),this.blockLen=0,++this.blocksCompressed===16&&this.pushChunk()}if(this.blockLen===0&&this.blocksCompressed<15){const a=Math.min(15-this.blocksCompressed,Math.floor((r-n-1)/se));if(a>0){let s,c;if(i!==null&&(n&3)===0)s=i,c=n>>>2;else{const l=a*se,d=new Uint8Array(this.aligned.buffer,0,l);if(d.set(t.subarray(n,n+l)),!ct)for(let u=0;u<l>>>2;u++)this.aligned[u]=d[u*4]|d[u*4+1]<<8|d[u*4+2]<<16|d[u*4+3]<<24;s=this.aligned,c=0}for(let l=0;l<a;l++)ke(this.cv,0,s,c+l*16,this.chunkCounter,se,this.startFlag(),this.cv,0,!1),this.blocksCompressed++;n+=a*se;continue}}const o=Math.min(se-this.blockLen,r-n);this.block.set(t.subarray(n,n+o),this.blockLen),this.blockLen+=o,n+=o}}digest(t=Vr){this.block.fill(0,this.blockLen);const n=new Uint32Array(this.loadBlockWords());let r=this.cv.slice(),i=this.chunkCounter,o=this.blockLen,a=this.startFlag()|Zt;const s=new Uint32Array(8);for(let d=this.stackLen-1;d>=0;d--)ke(r,0,n,0,i,o,a,s,0,!1),n.set(this.stack.subarray(d*8,d*8+8),0),n.set(s,8),r=Be.slice(),i=0,o=se,a=en;const c=new Uint8Array(t),l=new Uint32Array(16);for(let d=0,u=0;u<t;d++){ke(r,0,n,0,d,o,a|Fr,l,0,!0);for(let v=0;v<16&&u<t;v++)for(let p=0;p<32&&u<t;p+=8)c[u++]=l[v]>>>p&255}return c}}function An(e){const t=new Kr;return t.update(e),Array.from(t.digest(),n=>n.toString(16).padStart(2,"0")).join("")}const Gr=["primary","admission","forwardedAdmission","scopedAdmission","forwardedQuote","scopedQuote","forwardedPost","scopedPost","forwardedCancel","scopedCancel","receipt","extent"];function jt(e){return e.primary??(e.type==="encode"?e.forwardedQuote??e.scopedQuote??e.extentRefusal??e.forwardedRefusal??e.scopedRefusal:e.quoteRefusal??e.extentRefusal??e.settlementRefusal)??void 0}function wt(e){let t=e,n;for(;t!==void 0;){if(t.primary!==void 0)return t.primary;n=t.receiptRefusal??t.workRefusal??t.allocationRefusal??n,t=t.child}return n}function ge(e){const t=e.primary??e.quoteRefusal??e.allocationRefusal??e.workRefusal??e.workOverrun;if(t!==void 0)return t;if(e.allocationFailure!==void 0)for(const n of Gr){const r=e.allocationFailure[n];if(r!==null)return r}return(e.nativeAllocation===void 0?void 0:jt(e.nativeAllocation))??e.receiptRefusal??e.receiptCompletion??(e.retirementFailure===void 0?void 0:wt(e.retirementFailure))}function Hr(e){switch(e.type){case"value":return e.value;case"receiving":return ge(e.value);case"retirement":return wt(e.value);case"valueEffect":return e.child??e.producerRefusal??e.workRefusal??ge(e.receiving);case"receivingEffect":return(e.child===null?void 0:ge(e.child))??e.producerRefusal??e.workRefusal??ge(e.receiving);case"retirementEffect":return(e.child===null?void 0:wt(e.child))??e.producerRefusal??e.workRefusal??ge(e.receiving)}}function Jr(e){return e.primary??e.context??e.invariant??e.physicalInvariant??e.capacityInvariant??e.markerFailure??e.work??e.workOverrun??e.local??e.physical??(e.physicalReceipt===null?void 0:ge(e.physicalReceipt))??(e.allocation===null?void 0:jt(e.allocation))}class Nt{cause;allocation;encodeEffect;receiptRefusal;contextRefusal;workRefusal;settlementRefusal;progress;constructor(t){this.cause=t.cause,this.allocation=t.allocation,this.encodeEffect=t.encodeEffect,this.receiptRefusal=t.receiptRefusal,this.contextRefusal=t.contextRefusal,this.workRefusal=t.workRefusal,this.settlementRefusal=t.settlementRefusal,this.progress=t.progress}static fromValueError(t){return new Nt({cause:{type:"value",value:t},allocation:null,encodeEffect:null,receiptRefusal:null,contextRefusal:null,workRefusal:null,settlementRefusal:null,progress:t.retainedProgress})}get primaryValue(){return(this.cause===null?void 0:Hr(this.cause))??(this.encodeEffect===null?void 0:Jr(this.encodeEffect))??(this.allocation===null?void 0:jt(this.allocation))??this.receiptRefusal??this.contextRefusal??this.workRefusal??this.settlementRefusal??void 0}get kind(){return this.primaryValue?.kind??"invalidValue"}get message(){return this.primaryValue?.message??"original native snapshot refused"}get retainedProgress(){return this.progress}}function Xr(e){switch(e){case"invalidValue":case"canceled":case"ownershipLimit":case"allocationFailed":case"workLimit":case"depthLimit":case"unsupportedOwner":case"invariantViolated":return e;default:return}}class z extends Error{retainedReceipt={copiedItems:0,copiedBytes:0,retainedCapacityBytes:0,releasedBytes:0};get retainedProgress(){return this.retainedReceipt}withRetainedProgress(t){return this.retainedReceipt=t,this}kind;constructor(t,n){super(n),this.kind=t,this.name="ValueError"}under(t){return new z(this.kind,`${t}.${this.message}`).withRetainedProgress(this.retainedReceipt)}intoMessage(){return this.message}toString(){return this.message}}function Sn(e){const t=Xr(e);if(t===void 0)throw new z("invalidValue","unknown refusal kind");return t}async function ue(e,t){return t.scopedStage(async()=>{await t.beginStage(e.length);let n=0,r=0;for(let i=0;i<e.length;){const o=e.charCodeAt(i);let a=1;if(o<128)n++;else if(o<2048)n+=2;else if(o>=55296&&o<=56319){const s=e.charCodeAt(i+1);if(!(s>=56320&&s<=57343))throw new z("invalidValue","refusal text has an unpaired surrogate");n+=4,a=2}else{if(o>=56320&&o<=57343)throw new z("invalidValue","refusal text has an unpaired surrogate");n+=3}i+=a,(i-r>=256||i===e.length)&&(await t.advance(i-r),r=i)}return await t.charge(n),e})}async function Yr(e,t){return await t.checkpoint(),await t.charge(64),{kind:"text",value:await ue(Sn(e),t)}}async function Qr(e,t){return t.scopedStage(async()=>{if(await t.beginStage(1),e.kind!=="text")throw new z("invalidValue","expected refusal kind text");const n=Sn(e.value);return await t.step(),n})}async function Zr(e,t){return t.scopedStage(async()=>{await t.beginStage(3),await t.charge(256);const n=await Yr(e.kind,t),r=await ue("kind",t);await t.step();const i=await ue(e.message,t);await t.charge(64);const o=await ue("message",t);await t.step();const a=await $n(e.retainedProgress,t),s=await ue("retainedProgress",t);return await t.step(),{kind:"object",members:[{name:r,value:n},{name:o,value:{kind:"text",value:i}},{name:s,value:a}]}})}async function ei(e,t){return t.scopedStage(async()=>{if(await t.beginStage(3),e.kind!=="object")throw new z("invalidValue","expected refusal record");if(e.members.length!==3)throw new z("invalidValue","expected exactly kind, message and retainedProgress");let n,r,i;for(const s of e.members){if(s.name==="kind"&&n===void 0)n=s.value;else if(s.name==="message"&&r===void 0)r=s.value;else if(s.name==="retainedProgress"&&i===void 0)i=s.value;else throw new z("invalidValue","unknown or duplicate refusal member");await t.step()}if(n===void 0)throw new z("invalidValue","missing refusal kind");const o=await Qr(n,t);if(r?.kind!=="text")throw new z("invalidValue","expected refusal message text");if(await t.charge(64),i===void 0)throw new z("invalidValue","missing refusal retained receipt");const a=await On(i,t);return new z(o,await ue(r.value,t)).withRetainedProgress(a)})}const bt=["copiedItems","copiedBytes","retainedCapacityBytes","releasedBytes"];async function $n(e,t){return t.scopedStage(async()=>{await t.beginStage(4),await t.charge(320);const n=[];for(const r of bt){const i=e[r];if(!Number.isSafeInteger(i)||i<0)throw new z("invalidValue","refusal retained receipt requires exact unsigned axes");const o=await ue(r,t);await t.charge(64),n.push({name:o,value:{kind:"unsigned",value:BigInt(i)}}),await t.step()}return{kind:"object",members:n}})}async function On(e,t){return t.scopedStage(async()=>{if(await t.beginStage(4),e.kind!=="object"||e.members.length!==4)throw new z("invalidValue","refusal retained receipt requires four axes");const n={};for(const r of e.members){const i=bt.find(o=>o===r.name);if(i===void 0||n[i]!==void 0||r.value.kind!=="unsigned"||r.value.value<0n||r.value.value>BigInt(Number.MAX_SAFE_INTEGER))throw new z("invalidValue","refusal retained receipt has an unknown, repeated or inexact axis");n[i]=Number(r.value.value),await t.step()}if(bt.some(r=>n[r]===void 0))throw new z("invalidValue","refusal retained receipt is missing an axis");return n})}const tn=new DataView(new ArrayBuffer(8));function ti(e){if(e===null||typeof e!="object"||!("bits"in e)||typeof e.bits!="bigint"||e.bits<0n||e.bits>18446744073709551615n)throw new z("invalidValue","binary64 requires an unsigned 64-bit word");return{bits:e.bits}}function ni(e){return tn.setBigUint64(0,ti(e).bits),tn.getFloat64(0)}function re(e){throw new z("invalidValue",e)}async function Mt(e,t){return t.scopedStage(async()=>{await t.beginStage(e.length);let n=0,r=0;for(let i=0;i<e.length;){const o=e.charCodeAt(i);let a=1;if(o<128)n++;else if(o<2048)n+=2;else if(o>=55296&&o<=56319){const s=e.charCodeAt(i+1);s>=56320&&s<=57343||re("diagnostic text has an unpaired surrogate"),n+=4,a=2}else o>=56320&&o<=57343?re("diagnostic text has an unpaired surrogate"):n+=3;i+=a,(i-r>=256||i===e.length)&&(await t.advance(i-r),r=i)}return await t.charge(n),e})}async function rt(e,t,n){return n.scopedStage(async()=>{await n.checkpoint(),(e.kind!=="object"||e.members.length>t.length)&&re("expected closed diagnostic object"),await n.beginStage(e.members.length),await n.charge(t.length*8);const r=new Array(t.length);for(const i of e.members){const o=t.indexOf(i.name);(o<0||r[o]!==void 0)&&re("unknown or duplicate diagnostic field"),r[o]=i.value,await n.step()}return r})}function _t(e){return e===void 0&&re("missing diagnostic field"),e}function Ge(e){return e!==void 0&&e.kind!=="null"}async function Se(e,t){const n=_t(e);return n.kind!=="text"&&re("expected diagnostic text"),Mt(n.value,t)}async function lt(e,t){return t.scopedStage(async()=>{if(!Ge(e))return await t.checkpoint(),[];e.kind!=="array"&&re("expected diagnostic string array"),await t.beginStage(e.items.length),await t.charge(e.items.length*32);const n=[];for(const r of e.items)n.push(await Se(r,t)),await t.step();return n})}async function ri(e,t){const n=await rt(e,["line","column","length"],t);await t.charge(24);const r=[];for(const i of n){const o=_t(i);let a;o.kind==="float"?((typeof o.value.bits!="bigint"||o.value.bits<0n||o.value.bits>18446744073709551615n)&&re("expected exact u32 diagnostic span"),a=ni(o.value)):o.kind==="unsigned"||o.kind==="signed"?a=Number(o.value):re("expected exact u32 diagnostic span"),(!Number.isInteger(a)||a<0||a>4294967295)&&re("expected exact u32 diagnostic span"),r.push(a),await t.checkpoint()}return{line:r[0],column:r[1],length:r[2]}}async function ii(e,t){const n=await rt(e,["tokens","keywords","keys"],t);return await t.charge(72),{tokens:await lt(n[0],t),keywords:await lt(n[1],t),keys:await lt(n[2],t)}}const dt=["pluginId","appId","instanceId","module","bodyKey"];async function si(e,t){await t.charge(80);const n={};if(!Ge(e))return await t.checkpoint(),n;const r=await rt(e,dt,t);for(let i=0;i<dt.length;i++){const o=r[i];Ge(o)&&(n[dt[i]]=await Se(o,t))}return n}function oi(e){return e!=="info"&&e!=="warning"&&e!=="error"&&e!=="fatal"&&re("unknown diagnostic severity"),e}async function $o(e,t){return t.scopedStage(async()=>{const n=await rt(e,["code","severity","span","message","expected","scope"],t);await t.charge(192);const r=await Se(n[0],t),i=oi(await Se(n[1],t)),o=await ri(_t(n[2]),t),a=await Se(n[3],t),s=Ge(n[4])?await ii(n[4],t):void 0,c={code:r,severity:i,span:o,message:a,scope:await si(n[5],t)};return s!==void 0&&(c.expected=s),await t.checkpoint(),c})}function W(){return new z("invalidValue","native snapshot failure differs from its closed transport schema")}function Ne(e){if(e===null||typeof e!="object"||Array.isArray(e))throw W();return e}function w(e,t,n=e,r){return{key:e,name:n,codec:t}}function Q(e,t=r=>r,n=0){return{fieldCount:e.length,async encode(r,i){return i.scopedStage(async()=>{await i.beginStage(e.length);const o=Ne(r);await i.charge(64+e.length*64);const a=[];for(const s of e){const c=await s.codec.encode(s.read===void 0?o[s.key]:s.read(o),i),l=await Mt(s.name,i);a.push({name:l,value:c}),await i.step()}return{kind:"object",members:a}})},async decode(r,i){return i.scopedStage(async()=>{if(await i.beginStage(e.length),r.kind!=="object"||r.members.length!==e.length)throw W();await i.charge(64+e.length*8);const o=new Array(e.length);for(const s of r.members){const c=e.findIndex(l=>l.name===s.name);if(c<0||o[c]!==void 0)throw W();o[c]=s.value,await i.step()}await i.charge(64+e.length*8+n);const a={};for(let s=0;s<e.length;s++){const c=e[s],l=o[s];if(c===void 0||l===void 0)throw W();const d=await c.codec.decode(l,i);d!==void 0&&(a[c.key]=d)}return await i.checkpoint(),t(a)})}}}const He={async encode(e,t){if(!(e instanceof z))throw W();return Zr(e,t)},async decode(e,t){return ei(e,t)}},Bt={async encode(e,t){return $n(Ne(e),t)},async decode(e,t){return On(e,t)}},le={async encode(e,t){if(await t.checkpoint(),typeof e!="number"||!Number.isSafeInteger(e)||e<0)throw W();return await t.charge(64),{kind:"unsigned",value:BigInt(e)}},async decode(e,t){if(await t.checkpoint(),e.kind!=="unsigned"||e.value<0n||e.value>BigInt(Number.MAX_SAFE_INTEGER))throw W();return Number(e.value)}},Rn={async encode(e,t){if(await t.checkpoint(),typeof e!="boolean")throw W();return await t.charge(64),{kind:"boolean",value:e}},async decode(e,t){if(await t.checkpoint(),e.kind!=="boolean")throw W();return e.value}};function V(e,t="null"){return{async encode(n,r){if(n===void 0&&t==="null")throw W();return n==null?(await r.checkpoint(),await r.charge(64),{kind:"null"}):e.encode(n,r)},async decode(n,r){return await r.checkpoint(),n.kind==="null"?t==="undefined"?void 0:null:e.decode(n,r)}}}function ve(e){return{async encode(t,n){if(await n.checkpoint(),t!==e)throw W();return await n.charge(64),{kind:"text",value:await Mt(e,n)}},async decode(t,n){if(await n.checkpoint(),t.kind!=="text"||t.value!==e)throw W();return e}}}function Pn(e){return{encode:(t,n)=>e().encode(t,n),decode:(t,n)=>e().decode(t,n)}}function Tn(e){const t=Math.max(...Object.values(e).map(n=>n.fieldCount??0));return{async encode(n,r){const i=Ne(n).type;if(typeof i!="string"||!Object.hasOwn(e,i))throw W();const o=e[i];if(o===void 0)throw W();return o.encode(n,r)},async decode(n,r){return(await r.scopedStage(async()=>{if(n.kind!=="object"||n.members.length>t)throw W();await r.beginStage(n.members.length);let o;for(const s of n.members){if(s.name==="type"){if(o!==void 0||s.value.kind!=="text")throw W();o=s.value.value}await r.step()}if(o===void 0||!Object.hasOwn(e,o))throw W();const a=e[o];if(a===void 0)throw W();return a})).decode(n,r)}}}const Ln=Q(["bytes","ownedBytes","nextOwnedBytes","maximumBytes"].map(e=>w(e,le))),he=V(He),Ue=V(He,"undefined"),ai=[w("priorAdmittedBytes",V(le)),w("requestedBytes",V(le)),w("maximumBytes",V(le)),w("admittedBytes",le),w("actualCapacityBytes",V(le))];function jn(e){const t=+(e.priorAdmittedBytes!==null)+ +(e.requestedBytes!==null)+ +(e.maximumBytes!==null);if(t!==0&&t!==3)throw W();return e}const nn=Q(ai,jn),ci={async encode(e,t){return nn.encode(jn(Ne(e)),t)},decode:(e,t)=>nn.decode(e,t)},li=["primary","admission","forwardedAdmission","scopedAdmission","forwardedQuote","scopedQuote","forwardedPost","scopedPost","forwardedCancel","scopedCancel","receipt","extent"],di=Q([...li.map(e=>w(e,he)),w("progress",ci)]),Nn=Q([w("type",ve("decode")),w("request",V(Ln)),w("admitted",Rn),...["primary","quoteRefusal","extentRefusal","settlementRefusal"].map(e=>w(e,he)),w("actual",V(le))]),Mn=Q([w("type",ve("encode")),w("request",V(Ln)),w("admitted",Rn),...["primary","forwardedQuote","scopedQuote","extentRefusal","forwardedRefusal","scopedRefusal"].map(e=>w(e,he)),w("actual",V(le))]),ui=Tn({encode:Mn,decode:Nn}),fi=Q([...["primary","context","invariant","physicalInvariant","capacityInvariant","markerFailure","work","workOverrun","local","physical"].map(e=>w(e,he)),w("physicalReceipt",V(Pn(()=>Ct))),w("allocation",V(Mn))]);function hi(e){const t=e,n=t.primary??t.workRefusal??t.receiptRefusal??t.allocationRefusal;return e.retainedProgress=t.progressOverride??t.child?.retainedProgress??n?.retainedProgress??{copiedItems:0,copiedBytes:0,retainedCapacityBytes:0,releasedBytes:0},e}const Je=Q([...["primary","workRefusal","receiptRefusal","allocationRefusal"].map(e=>w(e,Ue)),w("progressOverride",V(Bt)),w("child",V(Pn(()=>Je),"undefined"))],hi,64),_n=[...["primary","quoteRefusal","allocationRefusal","workRefusal","workOverrun"].map(e=>w(e,Ue)),w("allocationFailure",V(di,"undefined")),w("receiptRefusal",Ue),w("receiptCompletion",Ue),w("nativeAllocation",V(Nn,"undefined")),w("retirementFailure",V(Je,"undefined")),w("retainedProgress",Bt,"progress")],Ct=Q(_n,e=>e,64),pi=Q([w("type",ve("receiving")),..._n.map(e=>({...e,read:t=>Ne(t.value)[e.key]}))],e=>(delete e.type,{type:"receiving",value:e}),64),ut=(e,t)=>Q([w("type",ve(e)),w("child",V(t)),w("producerRefusal",he),w("workRefusal",he),w("receiving",Ct)]),mi=Tn({value:Q([w("type",ve("value")),w("value",He)]),receiving:pi,retirement:Q([w("type",ve("retirement")),w("value",Je)]),valueEffect:ut("valueEffect",He),receivingEffect:ut("receivingEffect",Ct),retirementEffect:ut("retirementEffect",Je)});Q([w("cause",V(mi)),w("allocation",V(ui)),w("encodeEffect",V(fi)),...["receiptRefusal","contextRefusal","workRefusal","settlementRefusal"].map(e=>w(e,he)),w("progress",Bt)],e=>new Nt(e),64);function gi(e,t){if(e===null||typeof e!="object"||Array.isArray(e))throw new Error("IO contract value must be an object");const n=e;if(Object.keys(n).length!==t.length||t.some(r=>!Object.hasOwn(n,r)))throw new Error("IO contract fields do not match");return n}function yi(e){return`${e.artifactKind}@${e.standard}/${e.subset}`}function Oo(e){const t=e.indexOf("@");if(t<0)throw new Error("dialect coordinate is missing '@'");const n=e.lastIndexOf("/");if(n<=t)throw new Error("dialect coordinate is missing '/'");const r={artifactKind:e.slice(0,t),standard:e.slice(t+1,n),subset:e.slice(n+1)};if(!r.artifactKind||!r.standard||!r.subset)throw new Error("dialect coordinate has an empty component");return r}function Ro(e){return`${e.artifactId}!${yi(e.dialect)}`}function wi(e){if(e!=="Exact"&&e!=="Canonical"&&e!=="Semantic"&&e!=="Lossy")throw new Error("IO fidelity must be Exact, Canonical, Semantic, or Lossy");return e}function bi(e){const t=gi(e,["from","into","fidelity","sniffs"]);if(typeof t.sniffs!="boolean")throw new Error("IO entry sniffs must be a boolean");return{from:yt(t.from),into:yt(t.into),fidelity:wi(t.fidelity),sniffs:t.sniffs}}function xi(e){if(e===void 0)return[];if(!Array.isArray(e))throw new Error("IO entries must be an array");return e.map(bi)}const vi=new TextEncoder;vi.encode("SQLite format 3\0");const ki=512,Ei=4e6,Ii=5,Ai=48,Po="#808080",Si=new Set(["neutral","primary","secondary","tertiary","success","warning","danger","info"]),$i=new Set(["dot","cross","ring"]),Oi=new Set(["viridis","inferno","coolwarm","grayscale"]),Ri=new Set(["shape","face","edge","vertex"]);function X(e,t){if(e===null||typeof e!="object"||Array.isArray(e))return null;const n=e;for(const r of Object.keys(n))if(!t.includes(r))return null;return n}function be(e){return typeof e=="number"&&Number.isFinite(e)}function Z(e,t){return!Array.isArray(e)||e.length!==t||!e.every(be)?null:e}function Fe(e){return e[0]!==0||e[1]!==0||e[2]!==0}function we(e){const t=X(e,["en","de"]);return!t||typeof t.en!="string"||typeof t.de!="string"?null:t.en.trim()&&t.de.trim()?{en:t.en,de:t.de}:null}function fe(e,t){return e===void 0?t??null:typeof e=="string"&&Si.has(e)?e:null}function Pi(e){return e===void 0?{}:typeof e=="string"&&/^#[0-9a-fA-F]{6}$/.test(e)?{color:e}:null}function Ae(e){return typeof e=="string"&&e.length>0?e:null}function Ti(e){if(e===null||typeof e!="object"||Array.isArray(e))return null;const t=e.kind,n=Pi(e.color);if(!n)return null;if(t==="dimension"){const r=X(e,["kind","id","from","to","offset","text","tone","color"]),[i,o,a,s,c,l]=r?[Ae(r.id),Z(r.from,3),Z(r.to,3),Z(r.offset,3),we(r.text),fe(r.tone,"neutral")]:[];return!i||!o||!a||!s||!c||!l||o[0]===a[0]&&o[1]===a[1]&&o[2]===a[2]?null:{kind:t,id:i,from:o,to:a,offset:s,text:c,tone:l,...n}}if(t==="angle"){const r=X(e,["kind","id","vertex","directionA","directionB","radiusPx","text","tone","color"]);if(!r)return null;const i=r.radiusPx===void 0?Ai:r.radiusPx,[o,a,s,c,l,d]=[Ae(r.id),Z(r.vertex,3),Z(r.directionA,3),Z(r.directionB,3),we(r.text),fe(r.tone,"neutral")];return!o||!a||!s||!c||!l||!d||!be(i)||i<16||i>256?null:Fe(s)&&Fe(c)?{kind:t,id:o,vertex:a,directionA:s,directionB:c,radiusPx:i,text:l,tone:d,...n}:null}if(t==="marker"){const r=X(e,["kind","id","position","shape","axis","text","tone","color"]);if(!r)return null;const i=r.shape===void 0?"dot":r.shape,o=r.axis===void 0?void 0:Z(r.axis,3),[a,s,c,l]=[Ae(r.id),Z(r.position,3),we(r.text),fe(r.tone,"neutral")];return!a||!s||!c||!l||typeof i!="string"||!$i.has(i)||o===null||o&&!Fe(o)?null:{kind:t,id:a,position:s,shape:i,...o?{axis:o}:{},text:c,tone:l,...n}}if(t==="leader"){const r=X(e,["kind","id","anchor","labelOffsetPx","text","tone","color"]);if(!r)return null;const[i,o,a,s,c]=[Ae(r.id),Z(r.anchor,3),Z(r.labelOffsetPx,2),we(r.text),fe(r.tone,"neutral")];return i&&o&&a&&s&&c?{kind:t,id:i,anchor:o,labelOffsetPx:a,text:s,tone:c,...n}:null}return null}function To(e){const t=X(e,["title","items"]);if(!t||!Array.isArray(t.items)||t.items.length>ki)return null;const n=t.title===void 0?void 0:we(t.title);if(n===null)return null;const r=[],i=new Set;for(const o of t.items){const a=Ti(o);if(!a||i.has(a.id))return null;i.add(a.id),r.push(a)}return n?{title:n,items:r}:{items:r}}function Lo(e){const t=X(e,["meshId","domain","values","ramp","range","legend"]);if(!t)return null;const n=Ae(t.meshId),{domain:r,ramp:i,values:o}=t;if(!n||r!=="vertex"&&r!=="face"||typeof i!="string"||!Oi.has(i)||!Array.isArray(o)||o.length===0||o.length>Ei)return null;for(const d of o)if(d!==null&&!be(d))return null;const a=X(t.range,["min","max"]);if(!a||!be(a.min)||!be(a.max)||!(a.min<a.max))return null;const s=X(t.legend,["title","unit","ticks"]),c=s?we(s.title):null;if(!s||!c)return null;const l=s.ticks===void 0?Ii:s.ticks;return typeof l!="number"||!Number.isInteger(l)||l<2||l>9||s.unit!==void 0&&(typeof s.unit!="string"||s.unit.length===0)?null:{meshId:n,domain:r,values:o,ramp:i,range:{min:a.min,max:a.max},legend:typeof s.unit=="string"?{title:c,unit:s.unit,ticks:l}:{title:c,ticks:l}}}function Li(e){const t=X(e,["origin","normal","cap"]),n=t?Z(t.origin,3):null,r=t?Z(t.normal,3):null;if(!t||!n||!r||!Fe(r))return null;if(t.cap===void 0)return{origin:n,normal:r};const i=X(t.cap,["tone"]),o=i?fe(i.tone,"neutral"):null;return o?{origin:n,normal:r,cap:{tone:o}}:null}function ji(e){const t=X(e,["hover","selected","widthPx"]);if(!t)return null;const n=t.hover===void 0?void 0:fe(t.hover),r=t.selected===void 0?void 0:fe(t.selected);if(n===null||r===null)return null;const i=t.widthPx;return i!==void 0&&(!be(i)||i<1||i>8)?null:{...n?{hover:n}:{},...r?{selected:r}:{},...i===void 0?{}:{widthPx:i}}}function jo(e){const t=X(e,["pickFilter","section","highlight"]);if(!t)return null;const n={};if(t.pickFilter!==void 0){if(typeof t.pickFilter!="string"||!Ri.has(t.pickFilter))return null;n.pickFilter=t.pickFilter}if(t.section!==void 0){const r=Li(t.section);if(!r)return null;n.section=r}if(t.highlight!==void 0){const r=X(t.highlight,["face","edge","vertex"]);if(!r)return null;const i={};for(const o of["face","edge","vertex"]){if(r[o]===void 0)continue;const a=ji(r[o]);if(!a)return null;i[o]=a}n.highlight=i}return n}function No(e,t){const n=t.toLowerCase().split(/[-_]/u)[0];return n==="de"?e.de:n==="en"?e.en:`${e.en} | ${e.de}`}const Ni={viridis:["#440154","#3b528b","#21918c","#5ec962","#fde725"],inferno:["#000004","#57106e","#bc3754","#f98e09","#fcffa4"],coolwarm:["#3b4cc0","#8db0fe","#dddddd","#f4987a","#b40426"],grayscale:["#000000","#ffffff"]},Mi=Object.fromEntries(Object.entries(Ni).map(([e,t])=>[e,t.map(n=>[1,3,5].map(r=>Number.parseInt(n.slice(r,r+2),16)/255))]));function ft(e){return Math.min(255,Math.max(0,Math.floor(e*255+.5)))}function Bn(e,t){const n=Mi[e],r=n.length-1,i=Math.min(Math.max(t,0),1)*r,o=Math.min(Math.floor(i),r-1),a=i-o,s=n[o],c=n[o+1];return[ft(s[0]+(c[0]-s[0])*a),ft(s[1]+(c[1]-s[1])*a),ft(s[2]+(c[2]-s[2])*a)]}function _i(e){return`#${e.map(t=>t.toString(16).padStart(2,"0")).join("")}`}function Bi(e,t){return _i(Bn(e,t))}function Cn(e,t){return(t-e.range.min)/(e.range.max-e.range.min)}function Mo(e){const t=new Uint8Array(e.values.length*3),n=[128,128,128];for(let r=0;r<e.values.length;r+=1){const i=e.values[r],o=i===null?n:Bn(e.ramp,Cn(e,i));t[r*3]=o[0],t[r*3+1]=o[1],t[r*3+2]=o[2]}return t}function _o(e){const{min:t,max:n}=e.range,r=e.legend.ticks;return Array.from({length:r},(i,o)=>{const a=t+o*(n-t)/(r-1);return{value:a,hex:Bi(e.ramp,Cn(e,a))}})}function Bo(e){return e===void 0?{mesh:!0,face:!0,edge:!0,vertex:!0}:{mesh:e==="shape",face:e==="face",edge:e==="edge",vertex:e==="vertex"}}function Co(e){const t=Math.hypot(e.normal[0],e.normal[1],e.normal[2]),n=[e.normal[0]/t,e.normal[1]/t,e.normal[2]/t],r=n[0]*e.origin[0]+n[1]*e.origin[1]+n[2]*e.origin[2];return[-n[0],-n[1],-n[2],r]}const Ci=[{id:"en",variant:"En",label:"English"},{id:"de",variant:"De",label:"Deutsch"}],Di=[{id:"native",variant:"Native"},{id:"reuse",variant:"Reuse"}],Dn={locales:Ci,terminologies:Di},Do=Dn.locales.map(e=>e.id),Ui=Dn.terminologies.map(e=>e.id),Uo=e=>Ui.includes(e),Fi=16,zi=2,Vi=18,qi={content:Fi,pages:zi,controls:Vi},Fo="framework.stageActionFormPage",zo=Object.freeze(qi),xt=(e,t,n=[])=>{if(!e||typeof e!="object"||![Object.prototype,null].includes(Object.getPrototypeOf(e)))return;const r=Reflect.ownKeys(e);if(r.length<t.length||r.length>t.length+n.length||r.some(o=>typeof o!="string"||!t.includes(o)&&!n.includes(o)))return;const i={};for(const o of r){const a=Object.getOwnPropertyDescriptor(e,o);if(!a||!a.enumerable||!("value"in a))return;Object.defineProperty(i,o,{value:a.value,enumerable:!0})}return t.every(o=>Object.hasOwn(i,o))?i:void 0},ht=e=>typeof e=="string"&&e.length<=20&&/^(0|[1-9][0-9]*)$/.test(e)&&(e.length<20||e<="18446744073709551615");function Wi(e){const t=xt(e,["fieldOffset","diagnosticOffset"],["choice"]);if(!t||!ht(t.fieldOffset)||!ht(t.diagnosticOffset))return!1;if(!Object.hasOwn(t,"choice"))return!0;const n=xt(t.choice,["path","offset"]);if(!n||!ht(n.offset)||!Array.isArray(n.path)||Object.getPrototypeOf(n.path)!==Array.prototype||n.path.length<1||n.path.length>64||Reflect.ownKeys(n.path).length!==n.path.length+1)return!1;for(let r=0;r<n.path.length;r++){const i=Object.getOwnPropertyDescriptor(n.path,String(r));if(!i||!i.enumerable||!("value"in i)||typeof i.value!="string"||!i.value||["__proto__","prototype","constructor"].includes(i.value))return!1}return!0}function Vo(e,t,n){const r=xt(n,["token","page"]);if(!r||!vt(e.token,t)||!vt(r.token,t))throw new Error("staging.stale");if(!Wi(r.page))throw new Error("staging.page");const i=r.page;return{fieldOffset:i.fieldOffset,diagnosticOffset:i.diagnosticOffset,...i.choice?{choice:{path:[...i.choice.path],offset:i.choice.offset}}:{}}}function qo(e,t,n){return e==="refresh"||e==="fixed"&&t===n}const Wo="framework.stagedFormStatus",Ko="framework.stageActionForm",Dt=new Set(["__proto__","prototype","constructor"]);function rn(e){if(!e||typeof e!="object"||![Object.prototype,null].includes(Object.getPrototypeOf(e))||Reflect.ownKeys(e).length!==4)return!1;const t={};for(const r of["action","generation","revision","window"]){const i=Object.getOwnPropertyDescriptor(e,r);if(!i||!i.enumerable||!("value"in i)||typeof i.value!="string"||!i.value)return!1;t[r]=i.value}const n=t.generation;return/^(0|[1-9][0-9]{0,19})$/u.test(n)&&(n.length<20||n<="18446744073709551615")}function vt(e,t){return rn(e)&&rn(t)&&e.action===t.action&&e.generation===t.generation&&e.revision===t.revision&&e.window===t.window}function kt(e,t,n){const[r,...i]=t;if(!r||Dt.has(r))throw new Error("staging.path");if(!e||typeof e!="object")throw new Error("staging.parent");if(Array.isArray(e)){if(!/^(0|[1-9][0-9]*)$/u.test(r))throw new Error("staging.index");const a=Number(r);if(!Number.isSafeInteger(a)||a>=e.length)throw new Error("staging.index");const s=[...e];if(i.length)s[a]=kt(e[a],i,n);else if(n.kind==="remove")s.splice(a,1);else if(n.kind==="append"){if(!Array.isArray(e[a]))throw new Error("staging.array");s[a]=[...e[a],structuredClone(n.value)]}else s[a]=structuredClone(n.value);return s}const o={...e};if(i.length)o[r]=kt(e[r],i,n);else if(n.kind==="remove")delete o[r];else if(n.kind==="append"){const a=e[r];if(a!==void 0&&!Array.isArray(a))throw new Error("staging.array");o[r]=[...a??[],structuredClone(n.value)]}else o[r]=structuredClone(n.value);return o}function Go(e,t,n,r){if(!vt(t.token,n.token))throw new Error("staging.stale");if(n.edits.length<1||n.edits.length>8)throw new Error("staging.binding");if(n.layout==="preserve"&&(n.edits.length!==1||n.edits[0].source!=="text"))throw new Error("staging.layout");const i=n.edits.filter(s=>s.source!=="fixed");if(i.length>1||i.length===0&&r!==void 0)throw new Error("staging.input");const o=[];for(const s of n.edits){let c;if(s.source==="fixed")c=s.edit;else if(s.source==="text"){if(typeof r!="string")throw new Error("staging.input");c={kind:"set",path:s.path,value:r}}else{if(typeof r!="string"||s.options.length<1||s.options.length>32||s.options.some(d=>!d.key)||new Set(s.options.map(d=>d.key)).size!==s.options.length)throw new Error("staging.choice");const l=s.options.find(d=>d.key===r);if(!l)throw new Error("staging.choice");c={kind:s.kind,path:s.path,value:l.value}}if(c.path.length<1||c.path.length>64||c.path.some(l=>!l||Dt.has(l)))throw new Error("staging.path");o.push(c)}let a=e;for(const s of o)a=kt(a,s.path,s);return a}function Ho(e,t){let n=e;for(const r of t){if(Dt.has(r)||!n||typeof n!="object"||!Object.hasOwn(n,r))return;n=n[r]}return n}function Ki(e,t){const n=(e.actionSets??[]).filter(r=>r.appIds.includes(t.id));return n.length===0?t:{...t,actions:[...n.flatMap(r=>r.actions),...t.actions??[]]}}function Gi(e){const t=e.actionSets??[],n=new Set;for(const[r,i]of t.entries()){if(n.has(i.id))return`action set ${i.id} is declared twice`;if(n.add(i.id),i.appIds.length===0)return`action set ${i.id} has no member app`;const o=new Set;for(const a of i.actions){if(o.has(a.id))return`action set ${i.id} declares action ${a.id} twice`;o.add(a.id)}for(const a of i.appIds){const s=e.apps.find(d=>d.id===a);if(!s)return`action set ${i.id} names unknown app ${a}`;const c=(s.actions??[]).find(d=>o.has(d.id));if(c)return`app ${a} declares action ${c.id} that action set ${i.id} already provides`;const l=t.slice(0,r).find(d=>d.appIds.includes(a)&&d.actions.some(u=>o.has(u.id)));if(l)return`app ${a} receives an action from both action sets ${l.id} and ${i.id}`}}}function Hi(e){if((e.actionSets??[]).length===0)return e;const{actionSets:t,...n}=e;return{...n,apps:e.apps.map(r=>Ki(e,r))}}function Y(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)?e:void 0}function Pe(e,t){if(e===t)return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null||Array.isArray(e)!==Array.isArray(t))return!1;if(Array.isArray(e))return e.length===t.length&&e.every((o,a)=>Pe(o,t[a]));const n=e,r=t,i=Object.keys(n);return i.length===Object.keys(r).length&&i.every(o=>Object.hasOwn(r,o)&&Pe(n[o],r[o]))}function Et(e){return Array.isArray(e)?`[${e.map(Et).join(",")}]`:e!==null&&typeof e=="object"?`{${Object.keys(e).sort().map(t=>`${JSON.stringify(t)}:${Et(Reflect.get(e,t))}`).join(",")}}`:`${typeof e}:${JSON.stringify(e)}`}function Ji(e){const t=new Map;for(const n of e){const r=Et(n),i=t.get(r);if(i?.some(o=>Pe(o,n)))return!0;i?i.push(n):t.set(r,[n])}return!1}function Un(e,t){return Array.isArray(e)?e.some(n=>Un(n,t)):e==="object"?Y(t)!==void 0:e==="array"?Array.isArray(t):e==="string"?typeof t=="string":e==="integer"?typeof t=="number"&&Number.isInteger(t):e==="number"?typeof t=="number"&&Number.isFinite(t):e==="boolean"?typeof t=="boolean":e==="null"?t===null:!0}function Xi(e){let t=e.length;for(let n=0;n+1<e.length;n++){const r=e.charCodeAt(n);if(r>=55296&&r<=56319){const i=e.charCodeAt(n+1);i>=56320&&i<=57343&&(t--,n++)}}return t}function sn(e){const t=e.split("#",1)[0],n=t.indexOf("?"),r=n<0?t:t.slice(0,n),i=n<0?void 0:t.slice(n+1),o=r.indexOf(":"),a=o>0&&/^[A-Za-z][A-Za-z0-9+.-]*$/.test(r.slice(0,o))?r.slice(0,o):void 0,s=a===void 0?r:r.slice(o+1);if(!s.startsWith("//"))return{scheme:a,path:s,query:i};const c=s.indexOf("/",2);return{scheme:a,authority:c<0?s.slice(2):s.slice(2,c),path:c<0?"":s.slice(c),query:i}}function Ce(e){let t="";for(;e.length;)if(e.startsWith("../"))e=e.slice(3);else if(e.startsWith("./"))e=e.slice(2);else if(e.startsWith("/./"))e=e.slice(2);else if(e==="/.")e="/";else if(e.startsWith("/../")||e==="/..")e=e==="/.."?"/":e.slice(3),t=t.slice(0,Math.max(0,t.lastIndexOf("/")));else if(e==="."||e==="..")e="";else{const n=e.indexOf("/",e.startsWith("/")?1:0),r=n<0?e.length:n;t+=e.slice(0,r),e=e.slice(r)}return t}function ze(e,t){const n=sn(e),r=sn(t??""),i=n.scheme??r.scheme,o=n.scheme!==void 0?n.authority:n.authority??r.authority;let a,s;if(n.scheme!==void 0||n.authority!==void 0)a=Ce(n.path),s=n.query;else if(n.path==="")a=Ce(r.path),s=n.query??r.query;else if(n.path.startsWith("/"))a=Ce(n.path),s=n.query;else{const c=r.authority!==void 0&&r.path===""?"/":r.path.slice(0,r.path.lastIndexOf("/")+1);a=Ce(c+n.path),s=n.query}return(i===void 0?"":i+":")+(o===void 0?"":"//"+o)+a+(s===void 0?"":"?"+s)}function Yi(e,t){const n=t.indexOf("#"),r=n<0?t:t.slice(0,n),i=decodeURIComponent(n<0?"":t.slice(n+1)),o=ze(r,typeof Y(e.root)?.$id=="string"?Y(e.root).$id:void 0),a=Y(e.root)?.$id,s=Y(e.originalRoot)?.$id,c=r===""||typeof a=="string"&&ze(a)===o?e.root:typeof s=="string"&&ze(s)===o?e.originalRoot:e.documents.get(o);if(c===void 0||i!==""&&!i.startsWith("/"))return;let l=c;if(i!=="")for(const d of i.slice(1).split("/")){const u=d.replace(/~1/g,"/").replace(/~0/g,"~");l=Array.isArray(l)?/^(?:0|[1-9][0-9]*)$/.test(u)?l[Number(u)]:void 0:Y(l)?.[u]}return l===void 0?void 0:{...e,root:c,target:l}}function Qi(e){const t=new Map;for(const n of e){const r=Y(n)?.$id;if(typeof r!="string")throw Error("sibling schema document requires an id");const i=ze(r);if(t.has(i))throw Error("duplicate sibling schema id "+i);t.set(i,n)}return t}function Fn(e,t=new Map){if(typeof e!="object"||e===null)return e;const n=t.get(e);if(n!==void 0)return n;const r=Array.isArray(e)?new Array(e.length):Object.create(null);t.set(e,r);for(const i of Object.keys(e))Reflect.set(r,i,Fn(Reflect.get(e,i),t));return r}const Zi=new Map([[String.raw`^(?!/)(?!.*(?:^|/)\.\.(?:/|$))(?!.*\\)(?!.*\u0000).+$`,String.raw`^(?=[^\n\r\u2028\u2029])(?!/)(?:(?!\.\.(?:/|$))[^/\\\u0000\n\r\u2028\u2029]*(?:/|$))+$`]]);function es(e){return new RegExp(Zi.get(e)??e,"u")}function zn(e,t=e,n=[]){const r=Fn({schema:e,root:t,documents:n});return ts(r.schema,{root:r.root,originalRoot:r.root,documents:Qi(r.documents)})}function ts(e,t){const n=new Map,r=(o,a)=>{const s=Y(o);if(!s){if(o===!0)return()=>[];if(o===!1)return(m,y)=>[`${y} is refused by its false schema`];throw new Error("Schema object or boolean required")}let c=n.get(a.root);c||(c=new Map,n.set(a.root,c));const l=c.get(s);if(l)return l;let d;const u=(m,y)=>d(m,y);c.set(s,u);const v=typeof s.$ref=="string"?a.references?a.references.has(s)?{...a,target:a.references.get(s)}:void 0:Yi(a,s.$ref):void 0;if(typeof s.$ref=="string"&&!v)throw new Error("Unresolvable schema reference "+s.$ref);const p=v?r(v.target,v):void 0,b=Array.isArray(s.allOf)?s.allOf.map(m=>r(m,a)):[],O=Array.isArray(s.anyOf)?s.anyOf.map(m=>r(m,a)):void 0,_=Array.isArray(s.oneOf)?s.oneOf.map(m=>r(m,a)):void 0,G="not"in s?r(s.not,a):void 0,N="if"in s?r(s.if,a):void 0,P="then"in s?r(s.then,a):void 0,k="else"in s?r(s.else,a):void 0,E=Array.isArray(s.enum)?s.enum:void 0,A=typeof s.pattern=="string"?es(s.pattern):void 0,h=typeof s.minLength=="number"?s.minLength:void 0,f=typeof s.maxLength=="number"?s.maxLength:void 0,g=Array.isArray(s.items)?s.items.map(m=>r(m,a)):void 0,S=g===void 0&&"items"in s?r(s.items,a):void 0,R=g!==void 0&&"additionalItems"in s?r(s.additionalItems,a):void 0,T="contains"in s?r(s.contains,a):void 0,D=Array.isArray(s.required)?s.required.filter(m=>typeof m=="string"):[],x=Object.entries(Y(s.dependencies)??{}).map(([m,y])=>[m,Array.isArray(y)?y.filter(I=>typeof I=="string"):r(y,a)]),L=Y(s.properties)??{},j=Object.entries(L).map(([m,y])=>[m,r(y,a)]),B=Object.entries(Y(s.patternProperties)??{}).map(([m,y])=>[new RegExp(m,"u"),r(y,a)]),F="propertyNames"in s?r(s.propertyNames,a):void 0,C=Y(s.additionalProperties)?r(s.additionalProperties,a):void 0;return d=(m,y)=>{const I=[];p&&I.push(...p(m,y)),"const"in s&&!Pe(m,s.const)&&I.push(`${y} must equal its const`),E&&!E.some($=>Pe(m,$))&&I.push(`${y} must be an allowed enum value`);for(const $ of b)I.push(...$(m,y));if(O&&!O.some($=>$(m,y).length===0)&&I.push(`${y} must match one anyOf branch`),_){const $=_.map(U=>U(m,y)),ee=$.filter(U=>U.length===0).length;ee!==1&&I.push(`${y} must match exactly one oneOf branch (${ee} matched${ee?"":"; first error per branch: "+$.map((U,ie)=>`#${ie} ${U[0]}`).join(" | ")})`)}if(G&&G(m,y).length===0&&I.push(`${y} must not match its not schema`),N){const $=N(m,y).length===0?P:k;$&&I.push(...$(m,y))}if(!Un(s.type,m))return I.push(`${y} must be ${String(s.type)}`),I;if(typeof m=="string"){if(h!==void 0||f!==void 0){const $=Xi(m);h!==void 0&&$<h&&I.push(`${y} must contain at least ${h} character(s)`),f!==void 0&&$>f&&I.push(`${y} must contain at most ${f} character(s)`)}A&&!A.test(m)&&I.push(`${y} must match ${s.pattern}`)}if(typeof m=="number"&&typeof s.minimum=="number"&&m<s.minimum&&I.push(`${y} must be at least ${s.minimum}`),typeof m=="number"&&typeof s.maximum=="number"&&m>s.maximum&&I.push(`${y} must be at most ${s.maximum}`),typeof m=="number"&&typeof s.exclusiveMinimum=="number"&&m<=s.exclusiveMinimum&&I.push(`${y} must be greater than ${s.exclusiveMinimum}`),typeof m=="number"&&typeof s.exclusiveMaximum=="number"&&m>=s.exclusiveMaximum&&I.push(`${y} must be less than ${s.exclusiveMaximum}`),Array.isArray(m)){if(typeof s.minItems=="number"&&m.length<s.minItems&&I.push(`${y} must contain at least ${s.minItems} item(s)`),typeof s.maxItems=="number"&&m.length>s.maxItems&&I.push(`${y} must contain at most ${s.maxItems} item(s)`),s.uniqueItems===!0&&Ji(m)&&I.push(`${y} items must be unique`),g)for(let $=0;$<m.length;$++){const ee=g[$]??R;ee&&I.push(...ee(m[$],`${y}/${$}`))}else if(S)for(let $=0;$<m.length;$++)I.push(...S(m[$],`${y}/${$}`));T&&!m.some(($,ee)=>T($,`${y}/${ee}`).length===0)&&I.push(`${y} must contain a matching item`)}const H=Y(m);if(H){const $=Object.keys(H),ee=$.length;typeof s.minProperties=="number"&&ee<s.minProperties&&I.push(`${y} must contain at least ${s.minProperties} property(s)`),typeof s.maxProperties=="number"&&ee>s.maxProperties&&I.push(`${y} must contain at most ${s.maxProperties} property(s)`);for(const U of D)Object.hasOwn(H,U)||I.push(`${y}/${U} is required`);for(const[U,ie]of x)if(Object.hasOwn(H,U))if(typeof ie=="function")I.push(...ie(m,y));else for(const _e of ie)Object.hasOwn(H,_e)||I.push(`${y}/${_e} is required by ${U}`);for(const[U,ie]of j)Object.hasOwn(H,U)&&I.push(...ie(H[U],`${y}/${U}`));for(const U of $){F&&I.push(...F(U,`${y}/${U} (name)`));let ie=!1;for(const[_e,dr]of B)_e.test(U)&&(ie=!0,I.push(...dr(H[U],`${y}/${U}`)));Object.hasOwn(L,U)||ie||(s.additionalProperties===!1?I.push(`${y}/${U} is not allowed`):C&&I.push(...C(H[U],`${y}/${U}`)))}}return I},u},i=r(e,t);return Object.freeze({validate:o=>i(o,"")})}function ns(e,t,n=e,r=[]){return zn(e,n,r).validate(t)}const rs=JSON.parse('{"PluginTags":{"description":"Unlocalized group identifiers declared by a plugin. A plugin can belong to several groups.","type":"array","maxItems":256,"items":{"type":"string","maxLength":256,"pattern":"^[a-z0-9]+(-[a-z0-9]+)*$"},"uniqueItems":true,"default":[]},"CapabilityDescription":{"description":"💬️ What an agent-published verb says about itself in `semantics.description` — every `ActionDefinition`/`CommandDefinition` whose resolved `CapabilityAudience` is `agent` MUST declare one. The `LocalizedLabel` matrix (terminology × locale): every cell is one to three sentences on one line saying what the verb does, to what, and with which consequence; a destructive or export verb names exactly what is lost or written. English AND German, no default language. Three cross-field rules a JSON Schema cannot state are part of this contract and are enforced identically by Rust `catalog::description_problems` and TypeScript `capabilityDescriptionProblems` (`🌉️mcp/🗂️catalog`): the German cell differs from the English cell, no cell repeats the verb\'s own title in that locale, and no two verbs of one app share an English description.","type":"object","additionalProperties":false,"required":["native","reuse"],"properties":{"native":{"$ref":"#/$defs/CapabilityDescriptionLocales"},"reuse":{"$ref":"#/$defs/CapabilityDescriptionLocales"}}},"CapabilityDescriptionLocales":{"description":"🌐️ One terminology row of a `CapabilityDescription`: an English and a German sentence, both required.","type":"object","additionalProperties":false,"required":["de","en"],"properties":{"de":{"$ref":"#/$defs/CapabilityDescriptionSentence"},"en":{"$ref":"#/$defs/CapabilityDescriptionSentence"}}},"CapabilityDescriptionSentence":{"description":"✍️ One cell of a `CapabilityDescription`: starts with a capital letter or digit, stays on one line, ends with sentence punctuation, and is long enough to name an object and a consequence.","type":"string","minLength":24,"maxLength":480,"pattern":"^[A-ZÄÖÜ0-9].*[.!?]$"},"AppRef":{"type":"object","additionalProperties":false,"required":["pluginId","appId"],"properties":{"pluginId":{"type":"string","x-semio-ui":{"widget":"text","role":"value","label":{"en":"Plugin","de":"Plugin"},"group":"app","order":10}},"appId":{"type":"string","x-semio-ui":{"widget":"text","role":"value","label":{"en":"App","de":"App"},"group":"app","order":20}}}},"AppRole":{"type":"string","enum":["viewer","editor"]},"ToolRunDefinition":{"$ref":"https://json.schemas.assets.semio-tech.com/framework/tool-run/schema.json#/$defs/ToolRunDefinition"},"ToolDefinition":{"type":"object","additionalProperties":false,"required":["id","label","iconId"],"properties":{"id":{"type":"string","minLength":1},"label":{"$ref":"https://json.schemas.assets.semio-tech.com/framework/tool-run/schema.json#/$defs/LocalizedLabel"},"iconId":{"type":"string","minLength":1},"keys":{"type":"string","minLength":1},"run":{"$ref":"#/$defs/ToolRunDefinition"}}},"UtilityDefinition":{"type":"object","additionalProperties":false,"required":["id","label","iconId"],"properties":{"id":{"type":"string","minLength":1},"label":{"$ref":"https://json.schemas.assets.semio-tech.com/framework/tool-run/schema.json#/$defs/LocalizedLabel"},"iconId":{"type":"string","minLength":1},"group":{"type":"string"},"groupLabel":{"$ref":"https://json.schemas.assets.semio-tech.com/framework/tool-run/schema.json#/$defs/LocalizedLabel"},"keys":{"type":"string","minLength":1},"cursor":{"type":"string"},"category":{"enum":["selection","utilities","history","sync"]},"allowsActionsWhileActive":{"type":"boolean"},"run":{"$ref":"#/$defs/ToolRunDefinition"}}},"ShellFooterItemV1":{"type":"object","additionalProperties":false,"required":["id","placement","caption","logos"],"properties":{"id":{"type":"string","minLength":1},"placement":{"enum":["leading","trailing"]},"caption":{"type":"object","additionalProperties":false,"required":["en","de"],"properties":{"en":{"type":"string"},"de":{"type":"string"}}},"separator":{"type":"object","additionalProperties":false,"required":["en","de"],"properties":{"en":{"type":"string"},"de":{"type":"string"}}},"logos":{"type":"array","minItems":1,"items":{"type":"object","additionalProperties":false,"required":["href","src","alt"],"properties":{"href":{"type":"string","pattern":"^https://"},"src":{"type":"string","pattern":"^/"},"darkSrc":{"type":"string","pattern":"^/"},"alt":{"type":"string","minLength":1}}}}},"x-semio-formats":["🔣️jsonschema"]},"InputLabel":{"description":"🌐️ A localized input label or description: one text per locale ({en, de}), or the full LocalizedLabel matrix ({native: {en, de}, reuse: {en, de}}). Every locale is required and no text is empty — there is no default language.","oneOf":[{"$ref":"#/$defs/InputLabelLocales"},{"type":"object","additionalProperties":false,"required":["native","reuse"],"properties":{"native":{"$ref":"#/$defs/InputLabelLocales"},"reuse":{"$ref":"#/$defs/InputLabelLocales"}}}],"x-semio-formats":["🔣️jsonschema","🟦️typescript"]},"InputLabelLocales":{"description":"🌐️ One non-empty text per shell locale.","type":"object","additionalProperties":false,"required":["en","de"],"properties":{"en":{"type":"string","minLength":1},"de":{"type":"string","minLength":1}},"x-semio-formats":["🔣️jsonschema","🟦️typescript"]},"SchemaInvariant":{"description":"🧷️ One payload-intrinsic invariant a schema states that JSON Schema draft-07 cannot express (a cross-field or ordering rule): a stable kebab-case id, which a refusal outcome (`🎯️outcome`, code mutation.invariant) names as `invariant`, and its description per locale.","type":"object","additionalProperties":false,"required":["id","description"],"properties":{"id":{"type":"string","pattern":"^[a-z0-9]+(?:-[a-z0-9]+)*$"},"description":{"$ref":"#/$defs/InputLabelLocales"}},"x-semio-formats":["🔣️jsonschema","🟦️typescript"]},"SchemaInvariants":{"description":"🧷️ The value of one x-semio-invariant annotation: the invariants the annotated schema node states, each id unique within the annotation (one id may annotate every node it governs). Read by parseSchemaInvariants (TypeScript) and the schema-mutation-payload-parity lint.","type":"array","minItems":1,"items":{"$ref":"#/$defs/SchemaInvariant"},"x-semio-formats":["🔣️jsonschema","🟦️typescript"]},"FaultNoticeCode":{"description":"📢️ An app fault notice code: three or more dot-separated kebab segments — the app, the area, the refusal (generation3d.gumball.mesh-missing). Read by manifest::is_fault_notice_code (Rust) and isFaultNoticeCode (TypeScript).","type":"string","pattern":"^[a-z][a-z0-9]*(?:-[a-z0-9]+)*(?:\\\\.[a-z][a-z0-9]*(?:-[a-z0-9]+)*){2,}$"},"FaultNoticeText":{"description":"🗣️ One notice text: not blank, each {name} placeholder a param name ([a-z][A-Za-z0-9]*) filled from Fault.params, no other brace. That every cell of a notice names the same placeholders is checked by validate_fault_notices / validateFaultNotices.","allOf":[{"type":"string","pattern":"\\\\S"},{"type":"string","pattern":"^[^{}]*(?:\\\\{[a-z][A-Za-z0-9]*\\\\}[^{}]*)*$"}]},"FaultNoticeLocales":{"description":"🌐️ One notice text per shell locale.","type":"object","additionalProperties":false,"required":["en","de"],"properties":{"en":{"$ref":"#/$defs/FaultNoticeText"},"de":{"$ref":"#/$defs/FaultNoticeText"}}},"FaultNoticeDefinition":{"description":"📢️ One app-declared fault notice (design §20.12, AppDefinition.faultNotices): the code a guest refusal carries and its text in every terminology × locale cell. Codes are unique within an app (validate_fault_notices).","type":"object","additionalProperties":false,"required":["code","label"],"properties":{"code":{"$ref":"#/$defs/FaultNoticeCode"},"label":{"type":"object","additionalProperties":false,"required":["native","reuse"],"properties":{"native":{"$ref":"#/$defs/FaultNoticeLocales"},"reuse":{"$ref":"#/$defs/FaultNoticeLocales"}}}}},"FaultNoticeTable":{"description":"📋️ An app\'s published fault notices, in declaration order.","type":"array","items":{"$ref":"#/$defs/FaultNoticeDefinition"}},"InputUi":{"description":"🎛️ The value of the x-semio-ui annotation on one mutation input (a leaf payload property or the $defs entry it references): UI facts only, never a validation constraint — hard bounds stay in the standard keywords. An outer annotation overrides the one on its $ref target key by key. Read by manifest::mutation_input_defs (Rust) and mutationInputDefs (TypeScript).","type":"object","additionalProperties":false,"properties":{"widget":{"enum":["slider","stepper","dial","toggle","select","segmented","text","multiline","vector","color","reference","hidden"]},"role":{"enum":["value","target","discriminator"]},"label":{"$ref":"#/$defs/InputLabel"},"description":{"$ref":"#/$defs/InputLabel"},"step":{"type":"number","exclusiveMinimum":0},"precision":{"type":"integer","minimum":0,"maximum":15},"softMin":{"type":"number"},"softMax":{"type":"number"},"snaps":{"type":"array","items":{"type":"number"}},"optionSource":{"description":"🗝️ A string choice\'s options when no enum lists them: the KEYS of the object this RFC 6901 pointer template leads to in the document the editor previews; each {field} segment takes the edited payload\'s top-level member of that name — an object\'s key, or, on an array, the record whose own member of that name equals it (/hostSnapshot/widgets/{id}/params). A UI fact only — the payload schema stays open, so the fold decides an unknown key.","type":"object","additionalProperties":false,"required":["snapshot"],"properties":{"snapshot":{"type":"string","pattern":"^/"}}},"valueSource":{"description":"📸️ The document value a command form shows for this input when it opens: an RFC 6901 pointer into the artifact snapshot, where a {argument} segment picks the record of an array whose id equals that argument\'s value. argument names the form argument where it is not the property\'s own name. A UI fact only; a pointer that resolves to nothing leaves the declared default.","type":"object","additionalProperties":false,"required":["snapshot"],"properties":{"snapshot":{"type":"string","pattern":"^/"},"argument":{"type":"string","minLength":1}}},"snapSource":{"oneOf":[{"type":"object","additionalProperties":false,"required":["step"],"properties":{"step":{"const":true}}},{"type":"object","additionalProperties":false,"required":["config"],"properties":{"config":{"type":"string","minLength":1}}},{"type":"object","additionalProperties":false,"required":["snapshot"],"properties":{"snapshot":{"type":"string","pattern":"^(/.*)?$"}}}]},"unit":{"type":"string","minLength":1},"displayUnit":{"type":"string","minLength":1},"displayFactor":{"type":"number","not":{"const":0}},"scale":{"enum":["linear","log"]},"group":{"type":"string","minLength":1},"order":{"type":"integer"},"options":{"type":"object","additionalProperties":{"$ref":"#/$defs/InputLabel"}},"ref":{"type":"object","additionalProperties":false,"properties":{"kind":{"oneOf":[{"type":"string","minLength":1},{"type":"array","minItems":1,"items":{"type":"string","minLength":1}}]},"domain":{"type":"string","minLength":1},"granularity":{"type":"string","minLength":1}}}},"x-semio-formats":["🔣️jsonschema","🟦️typescript"]},"InputLabelGlossary":{"description":"📚️ The framework input-label glossary (🛂️manifest/🔣️input-labels.json): a label in every locale for the most frequent mutation input names, the fallback when an input carries no x-semio-ui.label.","type":"object","additionalProperties":false,"required":["schema","labels"],"properties":{"schema":{"const":"semio.manifest.input-label-glossary/v1"},"labels":{"type":"object","minProperties":200,"additionalProperties":{"$ref":"#/$defs/InputLabelLocales"}}},"x-semio-formats":["🔣️jsonschema","🟦️typescript"]},"InteractionOwner":{"description":"The one slot that owns an interaction domain\'s selection: an app-wide Tool (mode tool or ambient tool) or a window-specific Utility. `broadcast` on the selection spec is peer presence, not window scope.","oneOf":[{"type":"object","additionalProperties":false,"required":["kind","id"],"properties":{"kind":{"const":"tool"},"id":{"type":"string","minLength":1}}},{"type":"object","additionalProperties":false,"required":["kind","id"],"properties":{"kind":{"const":"utility"},"id":{"type":"string","minLength":1}}}]},"PanelSlot":{"description":"The slot a custom panel tab fills: the UI of one app-wide Tool, or the app-wide shell status surface (operation progress and cancellation).","oneOf":[{"type":"object","additionalProperties":false,"required":["kind","id"],"properties":{"kind":{"const":"tool"},"id":{"type":"string","minLength":1}}},{"type":"object","additionalProperties":false,"required":["kind"],"properties":{"kind":{"const":"status"}}}]},"InteractionOwnerDefinition":{"type":"object","additionalProperties":false,"required":["interactionId","owner"],"properties":{"interactionId":{"type":"string","minLength":1},"owner":{"$ref":"#/$defs/InteractionOwner"}}},"PanelSlotDefinition":{"type":"object","additionalProperties":false,"required":["panelTabId","slot"],"properties":{"panelTabId":{"type":"string","minLength":1},"slot":{"$ref":"#/$defs/PanelSlot"}}},"AppScopes":{"description":"Scope declarations of one app. Ambient tools are always-on app-wide Tools that no mode lists.","type":"object","additionalProperties":false,"properties":{"windowCatalogue":{"type":"boolean","description":"The windows\' Actions panels show the grouped catalogue the app publishes with its engagements."},"ambientTools":{"type":"array","items":{"$ref":"#/$defs/ToolDefinition"}},"interactionOwners":{"type":"array","items":{"$ref":"#/$defs/InteractionOwnerDefinition"}},"panelSlots":{"type":"array","items":{"$ref":"#/$defs/PanelSlotDefinition"}}}}}'),is={$defs:rs},Vn=is.$defs.PluginTags,ss=zn(Vn);function os(e){return Array.isArray(e)&&e.length<=Vn.maxItems&&ss.validate(e).length===0}const as="http://json-schema.org/draft-07/schema#",cs="https://semio.tech/framework/kernel/descriptor-text-policy/v1",ls="object",ds=!1,us=["version","maximumBytes","maximumCodeUnits"],fs={version:{const:1},maximumBytes:{type:"integer",minimum:1,maximum:9007199254740991},maximumCodeUnits:{type:"integer",minimum:1,maximum:9007199254740991}},hs={PluginDescriptorTextPolicy:{const:{version:1,maximumBytes:67108864,maximumCodeUnits:16777216}}},qn={$schema:as,$id:cs,type:ls,additionalProperties:ds,required:us,properties:fs,$defs:hs},Wn=Object.freeze(qn.$defs.PluginDescriptorTextPolicy.const);class Ve extends RangeError{constructor(t){super(`descriptor text exceeds its ${t} bound`),this.name="DescriptorTextLimitError"}}async function Kn(e,t){t?.throwIfAborted();const n=e();if(!t){await n;return}let r;const i=new Promise((a,s)=>{r=s}),o=()=>{r(t.reason)};t.addEventListener("abort",o,{once:!0});try{t.aborted&&o(),await Promise.race([n,i]),t.throwIfAborted()}catch(a){throw t.throwIfAborted(),a}finally{t.removeEventListener("abort",o)}}async function ps(e,t,n,r){if(r?.throwIfAborted(),ns(qn,n).length)throw Error("Invalid descriptor text policy");const{maximumBytes:i,maximumCodeUnits:o}=n;if(!e.body)return"";const a=e.body.getReader(),s=new TextDecoder;let c="",l=0;const d=()=>{a.cancel(r?.reason).catch(()=>{})};r?.addEventListener("abort",d,{once:!0});try{for(r?.throwIfAborted();;){const{done:v,value:p}=await a.read();if(r?.throwIfAborted(),v)break;if(l+=p.byteLength,l>i)throw new Ve("byte");const b=s.decode(p,{stream:!0});if(b.length>o-c.length)throw new Ve("code-unit");c+=b,await Kn(t,r),r?.throwIfAborted()}const u=s.decode();if(u.length>o-c.length)throw new Ve("code-unit");return c+u}catch(u){throw await a.cancel(u).catch(()=>{}),r?.throwIfAborted(),u}finally{r?.removeEventListener("abort",d),a.releaseLock()}}const ms="🧰️framework/🔨️modules/📚️compiler/🌍️world/🔤️fonts",gs=["🧮️LibertinusMath-Regular.otf","📖️LibertinusSerif-Regular.otf","🖋️LibertinusSerif-Italic.otf","⌨️LibertinusMono-Regular.otf","🔤️NotoColorEmoji-subset.ttf"],Ut=[{id:"compiler-fonts",route:"/r/80f921de1f7e/renderer-modules/compiler-fonts",directory:ms,files:gs},{id:"canvas-fonts",route:"/r/80f921de1f7e/renderer-modules/canvas-fonts",directory:"🧰️framework/🔨️modules/🖼️canvas/🖼️assets",files:["🔤️MapLabelSans.ttf"]},{id:"icon-pack",route:"/r/80f921de1f7e/renderer-modules/icon-pack",directory:"🧰️framework/🔨️modules/🖼️assets/🔣️icons/🤖️generated/🔤️shortcodes",files:["🔣️.json"]},{id:"emoji-fallback",route:"/r/80f921de1f7e/renderer-modules/emoji-fallback",directory:"🧰️framework/🔨️modules/🖼️assets/🔤️fonts/😀️noto-emoji/🌐️complete/📖️regular",files:["🔤️outline.ttf"],optional:!0}],ys=Ut.filter(({optional:e})=>!e).flatMap(({id:e,route:t,files:n})=>n.map(r=>({channel:e,route:t,file:r})));async function ws(e,t){const n=await t(e);if(!n.ok)throw new Error(`runtime-assets: ${n.status} for ${e}`);return new Uint8Array(await n.arrayBuffer())}async function bs(e,t,n){const r=e.semioSetRuntimeAssets;if(!r)return!1;const i=(b,O)=>n(new URL(`${b}/${encodeURIComponent(O)}`,t).href),o=e.semioSetEmojiOutlineFace,a=o?Promise.all(Ut.filter(({optional:b})=>b).flatMap(({route:b,files:O})=>O.map(_=>i(b,_)))).catch(b=>(console.error(`[runtime-assets] icons beyond the colour emoji face show placeholders: ${b instanceof Error?b.message:String(b)}`),[])):Promise.resolve([]),[s,c,l,d,u,v,p]=await Promise.all(ys.map(({route:b,file:O})=>i(b,O)));r(s,c,l,d,u,v,p);for(const b of await a)o(b);return!0}const pe=new Map;function xs(e){let t=pe.get(e);if(t===void 0){t=ws(e,r=>fetch(r)),pe.set(e,t);const n=t;n.then(()=>{pe.get(e)===n&&pe.delete(e)},()=>{pe.get(e)===n&&pe.delete(e)})}return t.then(n=>n.slice())}async function Jo(e){try{await bs(e,globalThis.location.href,xs)}catch(t){console.error(`[runtime-assets] icons and labels will not render: ${t instanceof Error?t.message:String(t)}`)}}const vs="/r/80f921de1f7e/renderer-modules/package-assets",ks=["🧰️framework/🔨️modules/🖼️assets/🔤️fonts",...Ut.map(({directory:e})=>e)];function Es(e,t){const n=e.split("/");if(!n.some(r=>r===""||r==="."||r==="..")&&ks.some(r=>e.startsWith(r+"/")))return new URL(hn(`${vs}/${n.map(encodeURIComponent).join("/")}`),t).href}async function Is(e){const t=new Uint8Array(await crypto.subtle.digest("SHA-256",e));return Array.from(t,n=>n.toString(16).padStart(2,"0")).join("")}async function Xo(e,t,n,r=Is){const i=[];for(const o of e){const a=Es(o.name,t);if(a===void 0)continue;const s=await n(a);if(!s.ok)throw new Error(`package-assets: ${s.status} for ${o.name}`);const c=await s.arrayBuffer();if(c.byteLength!==o.sizeBytes)throw new Error(`package-assets: ${o.name} has ${c.byteLength} bytes, its declaration says ${o.sizeBytes}`);const l=await r(c);if(l!==o.sha256)throw new Error(`package-assets: ${o.name} hashes to ${l}, its declaration says ${o.sha256}`);i.push([o.name,c])}return i}function As(e){const t=e.assets;if(t===void 0)return[];if(!Array.isArray(t))throw new Error("package-assets: descriptor assets is not a list");return t.map(n=>{const r=n;if(typeof r.name!="string"||r.name.length===0||typeof r.sizeBytes!="number"||!Number.isSafeInteger(r.sizeBytes)||r.sizeBytes<0||typeof r.sha256!="string"||!/^[0-9a-f]{64}$/u.test(r.sha256))throw new Error("package-assets: malformed asset declaration");return{name:r.name,sizeBytes:r.sizeBytes,sha256:r.sha256}})}class oe extends Error{code;constructor(t,n){super(`${t}: ${n}`),this.code=t,this.name="PackageComponentError"}}const on=/^[a-z0-9_-]{1,128}$/u,an=64;function Ss(e,t){const n=e.components;if(n===void 0)return null;if(!Array.isArray(n)||n.length===0||n.length>an)throw new oe("package-components.shape",`components must list 1 to ${an} declarations`);const r=new Set(t),i=new Map,o=[];for(const s of n){if(s===null||typeof s!="object"||Array.isArray(s)||Object.keys(s).sort().join(",")!=="apps,id")throw new oe("package-components.shape","a component declaration has exactly id and apps");const{id:c,apps:l}=s;if(typeof c!="string"||!on.test(c))throw new oe("package-components.id",`component id ${JSON.stringify(c)} must match ${on.source}`);if(o.some(d=>d.id===c))throw new oe("package-components.duplicate",`component ${c} is declared twice`);if(!Array.isArray(l)||l.length===0||l.some(d=>typeof d!="string"))throw new oe("package-components.apps",`component ${c} must serve at least one app id`);for(const d of l){if(!r.has(d))throw new oe("package-components.unknown-app",`component ${c} serves ${d}, which the app roster does not declare`);const u=i.get(d);if(u!==void 0)throw new oe("package-components.shared-app",`app ${d} belongs to both ${u} and ${c}`);i.set(d,c)}o.push(Object.freeze({id:c,apps:Object.freeze([...l])}))}const a=t.find(s=>!i.has(s));if(a!==void 0)throw new oe("package-components.unowned-app",`app ${a} belongs to no component`);return Object.freeze({declarations:Object.freeze(o),byApp:i})}function Yo(e,t){if(e===null)return null;if(t===null)return e.declarations[0].id;const n=e.byApp.get(t);if(n===void 0)throw new oe("package-components.unknown-app",`no component serves app ${t}`);return n}class $s extends Error{fault;constructor(t){super(t.message),this.name="SemioFaultError",this.fault=t}}Wn.maximumCodeUnits;function Me(e,t,n){return new $s({origin:"framework",code:t,severity:"error",message:`${t}: ${n}`,scope:{pluginId:e},retryable:!0})}async function Qo(e,t,n,r=()=>{}){const{descriptor:i,manifest:o}=await Ls(e,t,n,r);let a;try{a=As(i)}catch{throw Me(e,"plugin.descriptor-invalid","malformed package asset declaration")}a.length>0&&Jn.set(o,a);const s=Rs(e,i,o);s!==null&&Xn.set(o,s);const c=Ps(e,i);return c!==null&&Hn.set(o,c),Gn.set(o,Os(e,i)),o}function Os(e,t){const n=t.contributions?.ioEntries;try{return xi(n)}catch(r){throw Me(e,"plugin.descriptor-invalid",`malformed io entry declaration: ${r instanceof Error?r.message:String(r)}`)}}const Gn=new WeakMap;function Zo(e){return Gn.get(e)??[]}function Rs(e,t,n){try{return Ss(t,n.apps.map(r=>r.id))}catch(r){throw Me(e,"plugin.descriptor-invalid",r instanceof oe?r.message:"malformed package component declaration")}}function Ps(e,t){const n=t.quotas,r=[n?.memoryBytes,n?.minimumMemoryBytes];if(r.every(i=>i===void 0))return null;if(r.some(i=>i!==void 0&&!(Number.isSafeInteger(i)&&i>0)))throw Me(e,"plugin.descriptor-invalid","malformed memory quota");return{wantedBytes:r[0]??null,minimumBytes:r[1]??null}}const Hn=new WeakMap;function ea(e){return Hn.get(e)}const Jn=new WeakMap,Xn=new WeakMap;function ta(e){return Xn.get(e)}function na(e){return Jn.get(e)??[]}function Ts(e){const t=e.split(/[?#]/u)[0];return t.slice(0,t.lastIndexOf("/")+1)+"🔣️.json"}async function Ls(e,t,n,r){n?.throwIfAborted();const i=Ts(t),o=(s,c)=>Me(e,s,c),a=await fetch(i,n?{signal:n}:void 0);try{if(await Kn(r,n),n?.throwIfAborted(),!a.ok)throw o("plugin.descriptor-unavailable",`${i} (HTTP ${a.status})`);if(a.headers?.get?.("content-type")?.toLowerCase().includes("text/html"))throw o("plugin.descriptor-invalid",`${i} returned HTML`);let s;try{s=await ps(a,r,Wn,n)}catch(u){throw n?.throwIfAborted(),u instanceof Ve?o("plugin.descriptor-oversized",`${i} exceeds its response limit`):u}n?.throwIfAborted();let c;try{c=JSON.parse(s)}catch{throw n?.throwIfAborted(),o("plugin.descriptor-invalid",`${i} is not JSON`)}n?.throwIfAborted();const l=c&&typeof c=="object"&&"manifest"in c?c.manifest:void 0;if(!l||typeof l!="object"||!("pluginId"in l)||typeof l.pluginId!="string")throw o("plugin.descriptor-invalid","missing manifest owner");if(l.pluginId!==e)throw o("plugin.descriptor-identity-mismatch",`expected ${e}, received ${l.pluginId}`);if("tags"in l&&!os(l.tags))throw o("plugin.descriptor-invalid","invalid plugin tags");if(!("apps"in l)||!Array.isArray(l.apps))throw o("plugin.descriptor-invalid","missing app roster");if(l.apps.some(u=>typeof u?.id!="string"||!u.id.length))throw o("plugin.descriptor-invalid","missing app identity");if("examples"in l&&Array.isArray(l.examples)){for(const u of l.examples)if(!u?.dialect)throw o("plugin.descriptor-invalid",`example ${String(u?.id??"?")} misses its dialect`)}const d=Gi(l);if(d!==void 0)throw o("plugin.descriptor-invalid",d);return{descriptor:c,manifest:Hi(l)}}catch(s){throw await a.body?.cancel(s).catch(()=>{}),n?.throwIfAborted(),s}}JSON.stringify(["setContributions",{json:"",unit:99999,unitCount:99999}]).length;new TextEncoder;const js="semio.program-contributions-installed-v1";function ra(e,t){e.dispatchEvent(new CustomEvent(js,{detail:t}))}function ia(e,t,n){const r=new Set(n),i=[];for(const o of e){const a=o.pluginId===t;for(const s of o.manifest.topicContributions??[])(a||r.has(s.topic))&&i.push({pluginId:o.pluginId,topicContribution:s})}return JSON.stringify(i)}function sa(e,t,n,r){const i=e.find(s=>s.pluginId===n)?.consumes??[];if(r===void 0)return i;const o=t.find(s=>s.pluginId!==n&&(s.manifest.apps??[]).some(c=>c.id===r));if(o===void 0)return i;const a=new Set(i);return(e.find(s=>s.pluginId===o.pluginId)?.consumes??[]).filter(s=>a.has(s))}function oa(e,t){const n=e.modes.find(r=>r.id===t);if(n?.layoutId){const r=e.namedLayouts?.find(i=>i.id===n.layoutId);if(r)return r.layout}return e.defaultLayout}function Ft(e){return(e.dependencies??[]).filter(t=>t.activation!=="on-demand")}function Yn(e){return(e.activationEvents??[]).length>0}function cn(e,t,n=!1){if(n||!t?.length)return e;const r=new Set(typeof t=="string"?[t]:t),i=new Map(e.map(d=>[d.pluginId,d])),o=e.filter(d=>r.has(d.pluginId)),a=new Set(o.flatMap(d=>d.consumes??[])),s=e.filter(d=>!r.has(d.pluginId)&&!Yn(d)&&(d.contributes??[]).some(u=>a.has(u))),c=new Map,l=[...o,...s];for(const d of l)c.set(d.pluginId,d);for(let d=0;d<l.length;d++){const u=l[d];for(const v of Ft(u)){if(c.has(v.pluginId))continue;const p=i.get(v.pluginId);p&&(c.set(v.pluginId,p),l.push(p))}}return[...c.values()]}function Ns(e,t){const n=new Set(t.map(o=>o.pluginId)),r=new Set(t.flatMap(o=>o.consumes??[])),i=new Set(t.flatMap(o=>(o.dependencies??[]).filter(a=>a.activation==="on-demand").map(a=>a.pluginId)));return e.filter(o=>!n.has(o.pluginId)&&(i.has(o.pluginId)||(o.contributes??[]).some(a=>r.has(a))))}function aa(e,t,n){const r=new Map(e.map(s=>[s.pluginId,s])),i=[],o=new Set,a=s=>{if(t.has(s)||i.some(l=>l.pluginId===s))return!0;const c=r.get(s);if(!c||o.has(s))return!1;o.add(s);for(const l of Ft(c))if(!a(l.pluginId))return!1;return o.delete(s),i.push(c),!0};return a(n)?i:void 0}function Ms(e){return e?.map(t=>({pluginId:t}))}const pt="18446744073709551615";function Qn(e){if(!e)return null;const t=/^(\d+)\.(\d+)\.(\d+)$/.exec(e.trim());if(!t)return null;const n=t.slice(1).map(r=>r.replace(/^0+(?=\d)/,""));return n.some(r=>r.length>pt.length||r.length===pt.length&&r>pt)?null:n.join(".")}function _s(e){const t=/^=(\d+\.\d+\.\d+)$/.exec(e.trim());return t?Qn(t[1]):null}function Bs(e,t){const n=_s(t),r=Qn(e);return n!==null&&r===n}function Zn(e){const t=new Map(e.map(r=>[r.pluginId,r])),n=[];for(const r of e)for(const i of r.dependencies??[]){const o=t.get(i.pluginId);if(!o){n.push({code:"transaction.dependency-missing",pluginId:r.pluginId,dependsOn:i.pluginId});continue}i.version!==void 0&&o.version!==void 0&&!Bs(o.version,i.version)&&n.push({code:"transaction.version-mismatch",pluginId:r.pluginId,dependsOn:i.pluginId,required:i.version,actual:o.version})}return n}function Cs(e,t){const n=new Set,r=new Set,i=[];let o=null;function a(s){if(!(o||!t.has(s)||r.has(s))){if(n.has(s)){const c=i.indexOf(s);o=i.slice(c);return}n.add(s),i.push(s);for(const c of e.get(s)?.dependencies??[])if(t.has(c.pluginId)&&a(c.pluginId),o)return;i.pop(),n.delete(s),r.add(s)}}for(const s of[...t].sort())if(a(s),o)break;return o??[...t].sort()}function Ds(e){const t=Zn(e);if(t.length>0)return{order:[],errors:t};const n=new Map(e.map(l=>[l.pluginId,l])),r=new Map,i=new Map;for(const l of e){r.set(l.pluginId,r.get(l.pluginId)??0);for(const d of l.dependencies??[]){r.set(l.pluginId,(r.get(l.pluginId)??0)+1);const u=i.get(d.pluginId)??[];u.push(l.pluginId),i.set(d.pluginId,u)}}const o=[],a=new Map(r),s=[...r.entries()].filter(([,l])=>l===0).map(([l])=>l);for(;s.length>0;){s.sort();const l=s.shift();o.push(l);for(const d of i.get(l)??[]){const u=(a.get(d)??0)-1;a.set(d,u),u===0&&s.push(d)}}if(o.length===e.length)return{order:o,errors:[]};const c=new Set(e.map(l=>l.pluginId).filter(l=>!o.includes(l)));return{order:[],errors:[{code:"transaction.cycle",members:Cs(n,c)}]}}function Us(e,t){return e.filter(n=>(n.dependencies??[]).some(r=>r.pluginId===t)).map(n=>n.pluginId).sort()}class Fs{nodes;constructor(t){this.nodes=t}validate(){return Zn(this.nodes)}loadOrder(){return Ds(this.nodes)}dependents(t){return Us(this.nodes,t)}canUnload(t,n){return this.dependents(t).every(r=>!n.has(r))}}function er(e){const t=e.map(c=>({pluginId:c.pluginId,dependencies:c.dependencies===void 0?void 0:Ft(c)})),{order:n,errors:r}=new Fs(t).loadOrder(),i=new Map(e.map(c=>[c.pluginId,c]));if(r.length===0)return{order:n.map(c=>i.get(c)).filter(c=>c!==void 0),errors:[]};const o=new Set(r.flatMap(c=>c.code==="transaction.cycle"?c.members:[c.pluginId])),a=e.filter(c=>!o.has(c.pluginId)),s=er(a);return{order:s.order,errors:[...r,...s.errors]}}function mt(e,t){return e[t]??e.en??Object.values(e)[0]??""}function ca(e,t){switch(e.code){case"transaction.dependency-missing":return mt({en:`Plugin "${e.pluginId}" needs "${e.dependsOn}", which is not installed.`,de:`Das Plugin „${e.pluginId}“ benötigt „${e.dependsOn}“, welches nicht installiert ist.`},t);case"transaction.version-mismatch":return mt({en:`Plugin "${e.pluginId}" needs "${e.dependsOn}" ${e.required}, but ${e.actual} is installed.`,de:`Das Plugin „${e.pluginId}“ benötigt „${e.dependsOn}“ ${e.required}, installiert ist jedoch ${e.actual}.`},t);case"transaction.cycle":return mt({en:`Plugin dependency cycle: ${e.members.join(" → ")}.`,de:`Zyklische Plugin-Abhängigkeit: ${e.members.join(" → ")}.`},t)}}function zs(e,t){qs.get(Vs(e))?.(e,t)}globalThis.__semioMainThreadPluginBackboneOutbound=zs;function Vs(e){return e.startsWith("actor://")?e.slice(8):e}const qs=new Map;new TextEncoder;new TextDecoder("utf-8",{fatal:!0});const It=64*1024*1024;function zt(e,t){let n=t;for(;;){const r=n&127;if(n=Math.floor(n/128),n===0){e.push(r);return}e.push(r|128)}}function Vt(e,t){let n=0,r=1;for(let i=0;i<10;i++){const o=e[t[0]];if(o===void 0)throw new Error("wire frame varint: truncated");if(t[0]+=1,n+=(o&127)*r,(o&128)===0)return n;r*=128}throw new Error("wire frame varint: overlong varint (exceeds 10 bytes)")}function la(e,t){if(t<0n||t>0xffffffffffffffffn)throw new Error("wire frame varint: u64 range");let n=t;for(;;){const r=Number(n&0x7fn);if(n>>=7n,n===0n){e.push(r);return}e.push(r|128)}}function da(e,t){let n=0n;for(let r=0;r<10;r++){const i=e[t[0]];if(i===void 0)throw new Error("wire frame varint: truncated");if(t[0]+=1,n|=BigInt(i&127)<<BigInt(7*r),(i&128)===0){if(n>0xffffffffffffffffn)throw new Error("wire frame varint: u64 range");return n}}throw new Error("wire frame varint: overlong varint (exceeds 10 bytes)")}function ua(e,t){const n=new TextEncoder().encode(t);zt(e,n.length);for(const r of n)e.push(r)}function fa(e,t){const n=Vt(e,t),r=e.subarray(t[0],t[0]+n);if(r.length!==n)throw new Error("wire str: truncated");return t[0]+=n,new TextDecoder().decode(r)}function Ws(e,t){zt(e,t.length);for(const n of t)e.push(n)}function Ks(e,t){const n=Vt(e,t),r=e.subarray(t[0],t[0]+n);if(r.length!==n)throw new Error("wire bytes: truncated");return t[0]+=n,Array.from(r)}function ha(e,t){e.push(t?1:0)}function pa(e,t){const n=e[t[0]];if(n===void 0)throw new Error("wire bool: truncated");return t[0]+=1,n!==0}function ma(e,t){const n=new ArrayBuffer(8);new DataView(n).setFloat64(0,t,!0);for(const r of new Uint8Array(n))e.push(r)}function ga(e,t){const n=e.subarray(t[0],t[0]+8);if(n.length!==8)throw new Error("wire f64: truncated");return t[0]+=8,new DataView(n.buffer,n.byteOffset,8).getFloat64(0,!0)}function ya(e,t){zt(e,t.length);for(const n of t)Ws(e,n)}function wa(e,t){const n=Vt(e,t),r=[];for(let i=0;i<n;i++)r.push(Ks(e,t));return r}function Gs(e,t){return{byte:e,bytes:t,varint:r=>{if(typeof r=="number"){let i=r;for(;i>127;i=Math.floor(i/128))e(i%128|128);e(i)}else{let i=r;for(;i>0x7fn;i>>=7n)e(Number(i&0x7fn)|128);e(Number(i))}}}}function Hs(e,t){let n=0,r=!0;return e(Gs(o=>{r&&=t[n++]===o},o=>{for(let a=0;r&&a<o.length;a++)t[n+a]!==o[a]&&(r=!1);n+=o.length})),r&&n===t.length}const ye=65536,qe=2048,Js=2**30,tr=8192,Xs=/^[0-9a-f]{64}$/,it=e=>Number.isSafeInteger(e)&&e>=1&&e<=Js,$e=e=>"byteSize"in e,ln=(e,t)=>e.root!==t.root?e.root<t.root?-1:1:$e(e)?$e(t)?e.byteSize-t.byteSize:1:$e(t)?-1:e.width!==t.width?e.width-t.width:e.height-t.height;function nr(e){const t=[...e].sort(ln).filter((n,r,i)=>r===0||ln(i[r-1],n)!==0);return t.length===0?null:t.map(n=>$e(n)?`${n.root}:${n.byteSize}b`:`${n.root}:${n.width}x${n.height}`).join(",")}const Ys=/^([0-9a-f]{64}):(?:([1-9][0-9]{0,9})b|([1-9][0-9]{0,9})x([1-9][0-9]{0,9}))$/;function rr(e){if(e.length>tr)return null;const t=[];for(const n of e.split(",")){const r=Ys.exec(n);if(r===null)return null;const[,i,o,a,s]=r;if(o!==void 0){if(!it(Number(o)))return null;t.push({root:i,byteSize:Number(o)})}else{if(Number(a)>4294967295||Number(s)>4294967295)return null;t.push({root:i,width:Number(a),height:Number(s)})}}return nr(t)===e?t:null}const At="semio-blob:";function ba(e){const t=qt(e)===null?null:nr([{root:e.root,byteSize:e.byteSize}]);return t===null?null:At+t}function xa(e){if(!e.startsWith(At))return null;const t=rr(e.slice(At.length)),[n]=t??[];return t?.length===1&&$e(n)?n:null}const Te=e=>ye*qe**e,ir=(e,t,n)=>t===0?{hash:e,kind:"chunk",bytes:n}:{hash:e,kind:"node",level:t,byteSize:n};function qt(e){if(!Xs.test(e.root)||!it(e.byteSize))return null;let t=0;for(;Te(t)<e.byteSize;)t+=1;return ir(e.root,t,e.byteSize)}const Qs=e=>Array.from(e,t=>t.toString(16).padStart(2,"0")).join("");function sr(e,t){if(e.kind==="node"&&(!Number.isSafeInteger(e.level)||e.level<1||!it(e.byteSize)||e.byteSize>Te(e.level)))return!1;const n=e.kind==="chunk"?e.bytes:Math.ceil(e.byteSize/Te(e.level-1))*32;return t.length===n&&An(t)===e.hash}function or(e,t,n,r){const i=Qs(t.subarray(r*32,r*32+32));return ir(i,e.level-1,Math.min(n,e.byteSize-r*n))}function Zs(e,t){if(!sr(e,t))return null;if(e.kind==="chunk")return[];const n=Te(e.level-1);return Array.from({length:t.length/32},(r,i)=>or(e,t,n,i))}const Xe=8,de=(e,t)=>Object.assign(new Error(`${e}: ${t}`),{code:e});async function eo(e,t,n,r){const i=async a=>{r?.throwIfAborted();const s=await t(a.hash);if(s===void 0)throw de("blob.missing",a.hash);const c=Zs(a,s);if(c===null)throw de("blob.hash-mismatch",a.hash);return{link:a,bytes:s,children:c}},o=async a=>{for(let s=0;s<a.length;s+=Xe){const c=a.slice(s,s+Xe);for(const l of await Promise.all(c.map(i)))r?.throwIfAborted(),await n(l.link,l.bytes),l.children.length>0&&await o(l.children)}};await o([e]),r?.throwIfAborted()}async function va(e,t,n,r){const i=qt(e);if(i===null)throw de("blob.reference-invalid",e.root);await eo(i,t,n,r)}async function to(e,t,n,r,i={}){const o=qt(e);if(o===null||!Number.isSafeInteger(t)||!Number.isSafeInteger(n)||t<0||t>n||n>e.byteSize)throw de("blob.reference-invalid",e.root);i.signal?.throwIfAborted();const a=new Uint8Array(n-t);let s=0;const c=async l=>{for(let d=0;d<l.length;d+=Xe){const u=l.slice(d,d+Xe),v=await Promise.all(u.map(async({link:p,offset:b})=>{i.signal?.throwIfAborted();const O=await r(p.hash);if(i.signal?.throwIfAborted(),O===void 0)throw de("blob.missing",p.hash);if(!sr(p,O))throw de("blob.hash-mismatch",p.hash);return{link:p,offset:b,bytes:O}}));for(const{link:p,offset:b,bytes:O}of v)if(i.signal?.throwIfAborted(),p.kind==="chunk"){const _=O.subarray(Math.max(0,t-b),Math.min(O.length,n-b));a.set(_,s),s+=_.length,i.progress?.(s,n-t)}else{const _=Te(p.level-1),G=Math.floor(Math.max(0,t-b)/_),N=Math.min(Math.ceil((n-b)/_),O.length/32);await c(Array.from({length:N-G},(P,k)=>{const E=G+k;return{link:or(p,O,_,E),offset:b+E*_}}))}}};return t<n&&await c([{link:o,offset:0}]),i.signal?.throwIfAborted(),a}async function ka(e,t,n={}){return to(e,0,e.byteSize,t,n)}const dn=64;async function Ea(e,t,n,r={}){if(!it(e))throw de("blob.reference-invalid",String(e));const i=a=>({hash:An(a),bytes:a});let o=[];for(let a=0;a<e;a+=dn*ye){r.signal?.throwIfAborted();const s=Math.min(e,a+dn*ye),c=await t(a,s);if(c.length!==s-a)throw de("blob.missing",String(a));const l=Array.from({length:Math.ceil(c.length/ye)},(d,u)=>i(c.subarray(u*ye,(u+1)*ye)));await n(l),o.push(...l.map(d=>d.hash)),r.progress?.(s,e)}for(;o.length>1;){r.signal?.throwIfAborted();const a=Array.from({length:Math.ceil(o.length/qe)},(s,c)=>i(Uint8Array.from(o.slice(c*qe,(c+1)*qe).join("").match(/../g),l=>Number.parseInt(l,16))));await n(a),o=a.map(s=>s.hash)}return{root:o[0],byteSize:e}}const ae=8192,Ye=256,Oe={maximumBytes:It,maximumEnvelopes:ae,maximumDependenciesPerEnvelope:ae,maximumTotalDependencies:ae,maximumTargetSegmentsPerEnvelope:ae,maximumTotalTargetSegments:ae,maximumIdentifierBytes:Ye,maximumSchemaBytes:Ye,maximumPayloadBytes:It},no=It;class q extends Error{outcome;reason;constructor(t,n){super(`document backbone batch: ${n}`),this.name="DocumentBackboneBatchError",this.outcome=t,this.reason=n}}const ro=0xffffffffffffffffn;function ce(e,t,n){if(!Number.isSafeInteger(t)||t<0||t>n)throw new Error(`document backbone batch: invalid ${e}`);return t}function io(e,t){return{maximumBytes:ce("maximumBytes",e.maximumBytes,t.maximumBytes),maximumEnvelopes:ce("maximumEnvelopes",e.maximumEnvelopes,ae),maximumDependenciesPerEnvelope:ce("maximumDependenciesPerEnvelope",e.maximumDependenciesPerEnvelope,ae),maximumTotalDependencies:ce("maximumTotalDependencies",e.maximumTotalDependencies,ae),maximumTargetSegmentsPerEnvelope:ce("maximumTargetSegmentsPerEnvelope",e.maximumTargetSegmentsPerEnvelope,ae),maximumTotalTargetSegments:ce("maximumTotalTargetSegments",e.maximumTotalTargetSegments,ae),maximumIdentifierBytes:ce("maximumIdentifierBytes",e.maximumIdentifierBytes,Ye),maximumSchemaBytes:ce("maximumSchemaBytes",e.maximumSchemaBytes,Ye),maximumPayloadBytes:ce("maximumPayloadBytes",e.maximumPayloadBytes,t.maximumPayloadBytes)}}function so(e,t){const n=new TextEncoder,r=a=>{if(a<0n||a>ro)throw new Error("document backbone batch: invalid u64");t.varint(a)},i=a=>{t.varint(a.length),t.bytes(a)},o=a=>i(n.encode(a));t.varint(e.length);for(const a of e){o(a.mutation_id),o(a.document_id),o(a.actor),t.varint(a.dependencies.length);for(const s of a.dependencies)o(s);a.observed===null?t.varint(0):(t.varint(1),o(a.observed)),t.varint(a.target.length);for(const s of a.target)o(s);o(a.diff.schema),i(a.diff.payload),o(a.inverse.schema),i(a.inverse.payload),r(a.timestamp.actor),r(a.timestamp.physical_ms),r(a.timestamp.logical),r((a.transaction===null?0n:1n)|(a.verb===null?0n:2n)|(a.line===null?0n:4n)|(a.references===void 0?0n:8n)),a.transaction!==null&&(o(a.transaction.id),o(a.transaction.tool)),a.verb!==null&&o(a.verb),a.line!==null&&o(a.line),a.references!==void 0&&o(a.references)}}function oo(e,t,n,r,i=Oe,o=no){const a=io(n,i);if(!(e instanceof Uint8Array))throw new q("malformed","byte-array");if(!Number.isSafeInteger(t)||t<0||t>e.length)throw new q("malformed","position");if(e.length-t>a.maximumBytes)throw new q("limit","batch-bytes");const s=Math.min(e.length,t+a.maximumBytes),c=[t],l=()=>{const P=c[0];let k=0n;for(let E=0;E<10;E++){if(c[0]>=s&&s<e.length)throw new q("limit","batch-bytes");const A=e[c[0]];if(A===void 0)throw new q("malformed","truncated");c[0]+=1;const h=BigInt(A&127);if(E===9&&((A&128)!==0||h>1n))throw new q("malformed","u64-overflow");if(k|=h<<BigInt(E*7),(A&128)===0){if(c[0]-P>1&&h===0n)throw new q("malformed","nonminimal-varint");return k}}throw new q("malformed","u64-overflow")},d=(P,k)=>{const E=l();if(E>BigInt(P))throw new q("limit",k);return Number(E)},u=(P,k)=>{const E=d(P,k);if(E>s-c[0])throw s<e.length?new q("limit","batch-bytes"):new q("malformed","truncated");const A=e.slice(c[0],c[0]+E);return c[0]+=E,A},v=new TextDecoder("utf-8",{fatal:!0}),p=(P,k)=>{try{return v.decode(u(P,k))}catch(E){throw E instanceof q?E:new q("malformed","utf8")}},b=d(a.maximumEnvelopes,"envelopes"),O=[];let _=0,G=0,N=0;for(let P=0;P<b;P++){const k=p(a.maximumIdentifierBytes,"identifier-bytes"),E=p(a.maximumIdentifierBytes,"identifier-bytes"),A=p(a.maximumIdentifierBytes,"identifier-bytes"),h=d(a.maximumDependenciesPerEnvelope,"dependencies");if(h>a.maximumTotalDependencies-_)throw new q("limit","dependencies");_+=h;const f=[];for(let $=0;$<h;$++)f.push(p(a.maximumIdentifierBytes,"identifier-bytes"));const g=l();if(g>1n)throw new q("malformed","observed-flag");const S=g===1n?p(a.maximumIdentifierBytes,"identifier-bytes"):null,R=d(a.maximumTargetSegmentsPerEnvelope,"target-segments");if(R>a.maximumTotalTargetSegments-G)throw new q("limit","target-segments");G+=R;const T=[];for(let $=0;$<R;$++)T.push(p(a.maximumIdentifierBytes,"identifier-bytes"));const D=p(a.maximumSchemaBytes,"schema-bytes"),x=Math.min(o,a.maximumPayloadBytes-N),L=u(x,"payload-bytes");N+=L.length;const j=p(a.maximumSchemaBytes,"schema-bytes"),B=u(x-L.length,"payload-bytes");N+=B.length;const F={actor:l(),physical_ms:l(),logical:l()},C=l();if(C>0b1111n)throw new q("malformed","trailing-flags");const m=(C&0b01n)!==0n?{id:p(a.maximumIdentifierBytes,"identifier-bytes"),tool:p(a.maximumIdentifierBytes,"identifier-bytes")}:null,y=(C&0b10n)!==0n?p(a.maximumIdentifierBytes,"identifier-bytes"):null,I=(C&0b100n)!==0n?p(a.maximumIdentifierBytes,"identifier-bytes"):null,H=(C&0b1000n)!==0n?p(tr,"reference-bytes"):null;if(H!==null&&rr(H)===null)throw new q("malformed","references");O.push({mutation_id:k,document_id:E,actor:A,dependencies:f,observed:S,target:T,diff:{schema:D,payload:L},inverse:{schema:j,payload:B},timestamp:F,transaction:m,verb:y,line:I,...H===null?{}:{references:H}})}if(c[0]!==e.length)throw new q("malformed","trailing-bytes");if(!Hs(P=>so(O,P),e.subarray(t,c[0])))throw new q("malformed","noncanonical");return{envelopes:O,position:c[0]}}function Ia(e){return oo(e,0,Oe,!0,Oe,Oe.maximumPayloadBytes).envelopes}({...Oe});function st(e,t){return e.playgrounds.find(n=>n.variant===t||n.aliases.includes(t))}function ao(e,t){return st(e,t)?.pluginId??t}function co(e,t){return st(e,t)?.app}function ar(e,t){return{pluginId:t.pluginId,moduleUrl:t.role==="extension"?e.extensionModuleUrl(t.pluginId):e.moduleUrl(t.pluginId),contributes:t.contributes,consumes:t.consumes,activationEvents:t.activationEvents,...t.tags===void 0?{}:{tags:t.tags},dependencies:Ms(t.dependsOn)}}function lo(e){return[...e.plugins,...e.extensions].map(t=>ar(e,t))}function Aa(e,t){return Ns(lo(e),t).filter(Yn)}const un=16;class uo{catalog;variant;targets;defaultAppId;registryPluginId;hostMode;rows=[];reused;cursor=0;phase="rows";expanded=[];order=[];errors=[];constructor(t,n,r,i="variant"){this.catalog=t,this.variant=n,this.defaultAppId=co(t,n),this.registryPluginId=ao(t,n),this.hostMode=i==="all"||fo(t,n)!==void 0,this.targets=[...t.plugins,...t.extensions],r?.variant===n&&(this.reused={variant:n,defaultAppId:r.defaultAppId??this.defaultAppId,plugins:r.plugins,dependencyErrors:[]},this.phase="done")}stage(){return this.phase==="rows"?`plugin-graph:rows ${Math.min(this.cursor+un,this.targets.length)}/${this.targets.length}`:`plugin-graph:${this.phase}`}completion(){return this.phase==="done"?1:this.phase==="rows"?this.targets.length===0?.8:this.cursor/this.targets.length*.8:this.phase==="closure"?.85:.95}step(){if(this.phase==="rows"){const t=Math.min(this.cursor+un,this.targets.length);for(;this.cursor<t;this.cursor++)this.rows.push(ar(this.catalog,this.targets[this.cursor]));return this.cursor>=this.targets.length&&(this.phase="closure"),!0}if(this.phase==="closure"){const t=st(this.catalog,this.variant)?.guests;return this.expanded=t?cn(this.rows,[this.registryPluginId,...t]):cn(this.rows,this.hostMode?void 0:this.registryPluginId,this.hostMode),this.phase="order",!0}if(this.phase==="order"){const t=er(this.expanded);return this.order=t.order,this.errors=t.errors,this.phase="done",!1}return!1}finish(){for(;this.phase!=="done";)this.step();return this.reused??{variant:this.variant,defaultAppId:this.defaultAppId,plugins:this.order,dependencyErrors:this.errors}}}function Sa(e,t,n){return new uo(e,t,n).finish()}function fo(e,t){const n=st(e,t);if(n?.app!==void 0)return;const r=n?.pluginId??t;return e.hosts.find(i=>i.pluginId===r)}let K,Qe,Ze,St,We;const ho=256,Re=e=>({kind:e,items:0,bytes:0}),ne=e=>({kind:"pending",items:1,bytes:e}),Wt=e=>e.maxItems>=1&&e.maxBytes>=ho;function me(e){if(!Number.isSafeInteger(e)||e<0)throw new RangeError("Numeric index IDs must be nonnegative safe integers");return{high:0,low:e===0?0:e}}function ot(e,t){return e.high<t.high?-1:e.high>t.high?1:e.low<t.low?-1:e.low>t.low?1:0}function po(e){if(e.low<Number.MAX_SAFE_INTEGER)return{high:e.high,low:e.low+1};if(e.high===Number.MAX_SAFE_INTEGER)throw new RangeError("Numeric index insertion ordinal exhausted");return{high:e.high+1,low:0}}function et(e){return e&&(tt(e,1),e.refs++),e}function tt(e,t){if(!Number.isSafeInteger(e.refs)||e.refs<1||e.refs>Number.MAX_SAFE_INTEGER-t)throw new RangeError("Numeric index reference capacity exhausted")}function J(e){if(!e.entry||e.refs<1)throw new Error("Retired numeric index node");return e.entry}function Le(e){if(!e.payload)throw new Error("Retired numeric index payload");return e.payload.value}class Kt{#t=null;constructor(){Object.freeze(this)}static{K=(t,n)=>t.#e(n)}#e(t){t&&(this.#t={task:t,next:this.#t})}terminalIsEmpty(){return this.#t===null}advance(t){if(!this.#t)return Re("complete");if(!Wt(t))return Re("blocked");const n=this.#t;this.#t=n.next,n.next=null;const r=n.task;if(n.task=null,r.kind==="allocation"){const c=r.allocation.closeStep(this);return r.allocation.terminalIsEmpty()||this.#e(r),ne(c+24)}if(r.kind==="frame"){const c=r.frame,l=c.next;return c.node=null,c.next=null,l&&this.#e({kind:"frame",frame:l}),ne(64)}if(r.kind==="entry"){const c=r.entry;if(--c.refs<0)throw new Error("Numeric index entry released twice");if(c.refs!==0)return ne(24);const l=Le(c);return c.payload=null,{kind:"retired",value:l,items:1,bytes:40}}const i=r.node;if(--i.refs<0)throw new Error("Numeric index node released twice");if(i.refs!==0)return ne(24);const o=i.left,a=i.right,s=i.entry;return i.left=null,i.right=null,i.entry=null,s&&this.#e({kind:"entry",entry:s}),a&&this.#e({kind:"node",node:a}),o&&this.#e({kind:"node",node:o}),ne(128)}}function te(e,t,n,r){return{key:e,entry:t,left:n,right:r,built:null,allocated:!1}}class Ee{#t=[];#e=0;#n=0;#r=null;#c=!1;#l=0;#i=!1;nodes;constructor(t){this.nodes=t}advance(){if(!this.#c){if(this.#r){const o=this.#t[this.#n];return o?(o.owner===this.#r?(o.count++,this.#r=null,this.#n=0):this.#n++,24):(this.#t.push({owner:this.#r,count:1}),this.#r=null,this.#n=0,40)}if(this.#e<this.nodes.length*3){const o=this.nodes[Math.floor(this.#e/3)],a=this.#e%3===0?o.entry:this.#e%3===1?o.left:o.right;return this.#e++,a!==null&&typeof a!="number"&&(this.#r=a),32}for(const o of this.#t)tt(o.owner,o.count);for(const o of this.#t)o.owner.refs+=o.count;return this.#c=!0,32+this.#t.length*16}if(this.#l===this.nodes.length)return 0;const t=this.nodes[this.#l],n=o=>{if(typeof o!="number")return o;const a=this.nodes[o],s=a.built;return a.built=null,s},r=n(t.left),i=n(t.right);return t.built={refs:1,key:t.key,height:1+Math.max(r?.height??0,i?.height??0),left:r,right:i,entry:t.entry},t.allocated=!0,this.#l++,96}get ready(){return this.#c&&this.#l===this.nodes.length}get reservationsReady(){return this.#r===null&&this.#e===this.nodes.length*3}takeRoot(){if(!this.ready)throw new Error("Numeric allocation is incomplete");const t=this.nodes[this.nodes.length-1];if(!t.built)throw new Error("Numeric allocation already transferred");const n=t.built;return t.built=null,n}closeStep(t){this.#r=null;const n=this.nodes.pop();return n?(n.built&&K(t,{kind:"node",node:n.built}),this.#c&&!n.allocated&&(K(t,{kind:"entry",entry:n.entry}),n.left!==null&&typeof n.left!="number"&&K(t,{kind:"node",node:n.left}),n.right!==null&&typeof n.right!="number"&&K(t,{kind:"node",node:n.right})),n.built=null,136):this.#t.length?(this.#t.pop(),24):(this.#i=!0,16)}terminalIsEmpty(){return this.#i}}function Ie(e,t,n,r){const i=(n?.height??0)-(r?.height??0);if(i>1&&n){if((n.left?.height??0)>=(n.right?.height??0))return new Ee([te(e,t,n.right,r),te(n.key,J(n),n.left,0)]);const o=n.right;return new Ee([te(n.key,J(n),n.left,o.left),te(e,t,o.right,r),te(o.key,J(o),0,1)])}if(i<-1&&r){if((r.right?.height??0)>=(r.left?.height??0))return new Ee([te(e,t,n,r.left),te(r.key,J(r),0,r.right)]);const o=r.left;return new Ee([te(e,t,n,o.left),te(r.key,J(r),o.right,r.right),te(o.key,J(o),0,1)])}return new Ee([te(e,t,n,r)])}class fn{#t;#e=null;#n=null;#r=null;#c=null;#l=null;#i=null;#s="search";#o=null;key;entry;retirement;constructor(t,n,r,i){this.key=n,this.entry=r,this.retirement=i,this.#t=t}#d(t){this.#i&&K(this.retirement,{kind:"node",node:this.#i}),this.#i=t}advance(){if(this.#s==="ready"||this.#s==="closed")return 0;if(this.#o){if(!this.#o.ready)return this.#o.advance();const n=this.#o;return this.#o=null,this.#d(n.takeRoot()),K(this.retirement,{kind:"allocation",allocation:n}),64}if(this.#s==="search"){const n=this.#t;if(!n)this.entry&&(this.#o=Ie(this.key,this.entry,null,null)),this.#s="rebuild";else{const r=ot(this.key,n.key);r!==0?(this.#e={node:n,right:r>0,next:this.#e},this.#t=r>0?n.right:n.left):this.entry?(this.#o=Ie(this.key,this.entry,n.left,n.right),this.#t=null,this.#s="rebuild"):!n.left||!n.right?(this.#i=et(n.left??n.right),this.#t=null,this.#s="rebuild"):(this.#r=n,this.#t=n.right,this.#s="successor")}return 112}if(this.#s==="successor"){const n=this.#t;return n.left?(this.#n={node:n,right:!1,next:this.#n},this.#t=n.left):(this.#c=J(n),this.#l=n.key,this.#i=et(n.right),this.#t=null,this.#s="successor-rebuild"),48}if(this.#s==="successor-rebuild"){const n=this.#n;if(n){const r=n.node;this.#n=n.next,n.next=null,n.node=null,this.#o=Ie(r.key,J(r),this.#i,r.right)}else this.#o=Ie(this.#l,this.#c,this.#r.left,this.#i),this.#r=null,this.#c=null,this.#l=null,this.#s="rebuild";return 240}const t=this.#e;if(t){const n=t.node;this.#e=t.next,t.next=null,t.node=null,this.#o=Ie(n.key,J(n),t.right?n.left:this.#i,t.right?this.#i:n.right)}else this.#s="ready";return 240}get ready(){return this.#s==="ready"}takeRoot(){if(!this.ready)throw new Error("Numeric tree edit is not ready");const t=this.#i;return this.#i=null,this.#s="closed",t}closeInto(t){this.#i&&K(t,{kind:"node",node:this.#i}),this.#e&&K(t,{kind:"frame",frame:this.#e}),this.#n&&K(t,{kind:"frame",frame:this.#n}),this.#o&&K(t,{kind:"allocation",allocation:this.#o}),this.#o=null,this.#i=null,this.#e=null,this.#n=null,this.#r=null,this.#c=null,this.#l=null,this.#t=null,this.#s="closed"}}let $t;class Ot{#t;constructor(t){this.#t=t,Object.freeze(this)}static{$t=t=>new Ot(t),Qe=t=>t.#e(),Ze=(t,n)=>t.#r(n)}static empty(t={high:0,low:0}){return me(t.high),me(t.low),new Ot({ids:null,order:null,size:0,next:{high:t.high,low:t.low}})}#e(){if(!this.#t)throw new Error("Numeric index owner is closed");return this.#t}get size(){return this.#e().size}terminalIsEmpty(){return this.#t===null}nextOrdinal(){const t=this.#e().next;return{high:t.high,low:t.low}}capture(){const t=this.#e();return this.#n(),$t({ids:et(t.ids),order:et(t.order),size:t.size,next:t.next})}#n(){const t=this.#e();t.ids&&tt(t.ids,t.ids===t.order?2:1),t.order&&t.order!==t.ids&&tt(t.order,1)}assertCaptureCapacity(){this.#n()}get(t){const n=me(t);let r=this.#e().ids;for(;r;){const i=ot(n,r.key);if(i===0)return Le(J(r));r=i>0?r.right:r.left}}*[Symbol.iterator](){let t=this.#e().order,n=null;for(;t||n;){if(this.#e(),t){n={node:t,right:!1,next:n},t=t.left;continue}const r=n;n=r.next,t=r.node;const i=J(t);yield[i.id,Le(i)],this.#e(),t=t.right}}beginSet(t,n){const r=me(t);return St(this.capture(),r,{value:n})}beginRemove(t){const n=me(t);return St(this.capture(),n,null)}beginRead(){return We(this.capture(),null,!0)}beginSortedRead(){return We(this.capture(),null,!1)}beginLookup(t){const n=me(t);return We(this.capture(),n,!1)}beginClose(){const t=new Kt;return this.#r(t),t}#r(t){const n=this.#t;this.#t=null,n?.ids&&K(t,{kind:"node",node:n.ids}),n?.order&&K(t,{kind:"node",node:n.order})}}class cr{#t;#e;#n=null;#r=!1;key;static{We=(t,n,r)=>new cr(t,n,r)}constructor(t,n,r){this.key=n,this.#t=t;const i=Qe(t);this.#e=r?i.order:i.ids,Object.freeze(this)}advance(t){if(!this.#t)throw new Error("Numeric index reader is closed");if(this.#r)return{kind:"complete",items:0,bytes:0};if(!Wt(t))return{kind:"blocked",items:0,bytes:0};if(this.key){const o=this.#e;if(!o)return this.#r=!0,{kind:"complete",items:1,bytes:16};const a=ot(this.key,o.key);if(a!==0)return this.#e=a>0?o.right:o.left,{kind:"pending",items:1,bytes:32};this.#e=null,this.#r=!0;const s=J(o);return{kind:"value",id:s.id,ordinal:{...s.ordinal},value:Le(s),items:1,bytes:64}}if(this.#e)return this.#n={node:this.#e,right:!1,next:this.#n},this.#e=this.#e.left,{kind:"pending",items:1,bytes:64};const n=this.#n;if(!n)return this.#r=!0,{kind:"complete",items:1,bytes:16};const r=n.node;this.#n=n.next,n.next=null,n.node=null,this.#e=r.right;const i=J(r);return{kind:"value",id:i.id,ordinal:{...i.ordinal},value:Le(i),items:1,bytes:80}}terminalIsEmpty(){return this.#t===null&&this.#n===null&&this.#e===null}beginClose(){if(!this.#t)throw new Error("Numeric index reader is already closed");const t=new Kt;return Ze(this.#t,t),this.#n&&K(t,{kind:"frame",frame:this.#n}),this.#t=null,this.#e=null,this.#n=null,this.#r=!0,t}}class lr{#t;#e;#n;#r=null;#c=null;#l=null;#i=null;#s=null;#o=null;#d=new Kt;#a="lookup";key;static{St=(t,n,r)=>new lr(t,n,r)}constructor(t,n,r){this.key=n,this.#e=t,this.#n=Qe(t).ids,this.#t=r,Object.freeze(this)}advance(t){if(this.#a==="closed")return Re("complete");if(!Wt(t))return Re("blocked");const n=this.#d;if(!n.terminalIsEmpty())return n.advance(t);if(this.#a==="ready")return Re("ready");if(this.#a==="rejected")return{kind:"rejected",reason:"ordinal-exhausted",items:0,bytes:0};const r=Qe(this.#e);if(this.#a==="lookup"){const o=this.#n;if(!o)this.#a="entry";else{const a=ot(this.key,o.key);a===0?(this.#r=J(o),this.#n=null,this.#a="entry"):this.#n=a>0?o.right:o.left}return ne(32)}if(this.#a==="entry"){if(!this.#t&&!this.#r)return this.#o=this.#e.capture(),this.#a="ready",ne(32);if(this.#t){if(!this.#r&&r.next.high===Number.MAX_SAFE_INTEGER&&r.next.low===Number.MAX_SAFE_INTEGER)return this.#a="rejected",{kind:"rejected",reason:"ordinal-exhausted",items:1,bytes:16};this.#c={refs:1,id:this.key.low,ordinal:this.#r?.ordinal??r.next,payload:this.#t},this.#t=null}return this.#l=new fn(r.ids,this.key,this.#c,n),this.#a="ids",ne(96)}if(this.#a==="ids"||this.#a==="order"){if(!this.#l.ready)return ne(this.#l.advance());const o=this.#l.takeRoot();return this.#l=null,this.#a==="ids"?(this.#i=o,this.#l=new fn(r.order,this.#r?.ordinal??this.#c.ordinal,this.#c,n),this.#a="order"):(this.#s=o,this.#a="publish"),ne(64)}const i=this.#c!==null&&this.#r===null;return this.#o=$t({ids:this.#i,order:this.#s,size:r.size+(i?1:this.#c?0:-1),next:i?po(r.next):r.next}),this.#i=null,this.#s=null,this.#a="ready",ne(64)}takeResult(){if(this.#a!=="ready")return null;const t=this.#o;return this.#o=null,t}terminalIsEmpty(){return this.#a==="closed"&&this.#d===null}beginClose(){if(this.#a==="closed")throw new Error("Numeric index edit is already closed");const t=this.#d;return this.#d=null,this.#e&&Ze(this.#e,t),this.#o&&Ze(this.#o,t),this.#i&&K(t,{kind:"node",node:this.#i}),this.#s&&K(t,{kind:"node",node:this.#s}),this.#c&&K(t,{kind:"entry",entry:this.#c}),this.#t&&K(t,{kind:"entry",entry:{refs:1,id:this.key.low,ordinal:this.key,payload:this.#t}}),this.#l?.closeInto(t),this.#e=null,this.#o=null,this.#i=null,this.#s=null,this.#c=null,this.#t=null,this.#l=null,this.#n=null,this.#r=null,this.#a="closed",t}}const mo="semio-site";function go(e,t){return e.length===1?"/":`/${t}/`}function $a(e){return e?.editors.find(t=>t.variant===e.current)?.example}function Oa(e){return e?.editors.find(t=>t.variant===e.current)?.documentExample}function Ra(e){const t=e.getElementById(mo)?.textContent;if(!t)return;const n=JSON.parse(t);if(n.version!==1||!n.editors.some(r=>r.variant===n.current))throw new Error("Invalid embedded site declaration");return n}function Pa(e){const{built:t,playgrounds:n,search:r,site:i}=e,o=l=>n.find(d=>d.variant===l||d.aliases?.includes(l)),a=o(t)?.pluginId,s=i?.current??new URLSearchParams(r).get("plugin");if(!s||a===void 0)return t;const c=o(s);if(c?.pluginId===a)return c.variant;if(i)throw new Error(`Site editor ${s} is not a playground of the built plugin ${a}`);return t}function Ta(e){return{title:e.title,label:e.switcher,home:{href:"/",name:e.home},recovery:e.recovery,editors:e.editors.map(t=>({href:go(e.editors,t.variant),name:t.name,purpose:t.purpose,current:t.variant===e.current}))}}export{Hs as $,ma as A,ga as B,Yo as C,Xo as D,It as E,Ms as F,Ts as G,Do as H,An as I,Bs as J,Jo as K,ye as L,bo as M,Ot as N,xa as O,va as P,ns as Q,hn as R,$s as S,$o as T,pa as U,z as V,la as W,da as X,ya as Y,wa as Z,Ao as _,vo as a,Ia as a0,yr as a1,Qo as a2,na as a3,ta as a4,ea as a5,_o as a6,No as a7,Po as a8,Bo as a9,rn as aA,fo as aB,Tt as aC,Ea as aD,cn as aE,ao as aF,Ft as aG,Ns as aH,co as aI,lo as aJ,Aa as aK,ca as aL,Zn as aM,sa as aN,ra as aO,ia as aP,Ro as aQ,Kr as aR,oa as aS,Zo as aT,mn as aU,os as aV,Eo as aW,Ni as aa,Co as ab,Mo as ac,Uo as ad,Ui as ae,To as af,Lo as ag,jo as ah,uo as ai,Xe as aj,qt as ak,ba as al,At as am,ka as an,nr as ao,tr as ap,Zs as aq,zo as ar,vt as as,Ko as at,Fo as au,Vo as av,Go as aw,Ho as ax,qo as ay,Wo as az,ko as b,xo as c,yo as d,wo as e,Sa as f,Oa as g,$a as h,Ta as i,So as j,Oo as k,yi as l,Io as m,Ds as n,aa as o,gn as p,Vt as q,Ra as r,Pa as s,fa as t,Ks as u,rr as v,zt as w,ua as x,Ws as y,ha as z};
