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

const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["r/80f921de1f7e/assets/chunk-C6ogSdgq.js","r/80f921de1f7e/assets/chunk-Dhb5Sw8W.js","r/80f921de1f7e/assets/asset-BnuhLJ6X.css"])))=>i.map(i=>d[i]);
import{p as c,a as z,M as w,b as g,m as h,c as R,d as v,e as k,r as _,s as E,f as O,g as A,h as M,_ as L,i as T}from"./chunk-Dhb5Sw8W.js";(function(){const i=document.createElement("link").relList;if(i&&i.supports&&i.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))r(t);new MutationObserver(t=>{for(const a of t)if(a.type==="childList")for(const n of a.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&r(n)}).observe(document,{childList:!0,subtree:!0});function o(t){const a={};return t.integrity&&(a.integrity=t.integrity),t.referrerPolicy&&(a.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?a.credentials="include":t.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(t){if(t.ep)return;t.ep=!0;const a=o(t);fetch(t.href,a)}})();const D=[{kindId:"s.stdio.las.standard.1-0.representation.document",shortId:"las",aliases:[],mimes:["application/vnd.las"],extensions:[".las"],artifactRef:"s.stdio.las@1.0/*"},{kindId:"s.stdio.html.standard.5.representation.document",shortId:"html",aliases:[],mimes:["text/html"],extensions:[".html",".htm"],artifactRef:"s.stdio.html@5/*"},{kindId:"s.stdio.epw.standard.energyplus.representation.document",shortId:"epw",aliases:[],mimes:[],extensions:[".epw"],artifactRef:"s.stdio.epw@energyplus/*"},{kindId:"s.stdio.zip.standard.2-0.representation.document",shortId:"zip",aliases:[],mimes:["application/zip"],extensions:[".zip"],artifactRef:"s.stdio.zip@2.0/*"},{kindId:"s.stdio.gif.standard.89a.representation.document",shortId:"gif",aliases:[],mimes:["image/gif"],extensions:[".gif"],artifactRef:"s.stdio.gif@89a/*",revisions:[{kindId:"s.stdio.gif.standard.89a.representation.document",artifactRef:"s.stdio.gif@89a/*",sniff:{window:6,contains:["GIF89a"]}},{kindId:"s.stdio.gif.standard.87a.representation.document",artifactRef:"s.stdio.gif@87a/*",sniff:{window:6,contains:["GIF87a"]}}]},{kindId:"s.stdio.mp4.standard.isobmff.representation.document",shortId:"mp4",aliases:[],mimes:["video/mp4"],extensions:[".mp4"],artifactRef:"s.stdio.mp4@isobmff/*"},{kindId:"s.stdio.svg.standard.1-1.representation.document",shortId:"svg",aliases:[],mimes:["image/svg+xml"],extensions:[".svg"],artifactRef:"s.stdio.svg@1.1/*"},{kindId:"s.stdio.mp3.standard.mpeg1-layer3.representation.document",shortId:"mp3",aliases:[],mimes:["audio/mpeg"],extensions:[".mp3"],artifactRef:"s.stdio.mp3@mpeg1-layer3/*"},{kindId:"s.stdio.ifc.standard.4.representation.document",shortId:"ifc",aliases:[],mimes:["application/x-ifc"],extensions:[".ifc"],artifactRef:"s.stdio.ifc@4/*",revisions:[{kindId:"s.stdio.ifc.standard.4.representation.document",artifactRef:"s.stdio.ifc@4/*",sniff:{window:4096,contains:["'IFC4'"]}},{kindId:"s.stdio.ifc.standard.2x3.representation.document",artifactRef:"s.stdio.ifc@2x3/*",sniff:{window:4096,contains:["'IFC2X3'"]}},{kindId:"s.stdio.ifc.standard.4x3.representation.document",artifactRef:"s.stdio.ifc@4x3/*",sniff:{window:4096,contains:["'IFC4X3"]}}]},{kindId:"s.stdio.bcf.standard.2-1.representation.document",shortId:"bcfzip",aliases:[],mimes:["application/vnd.bcf+xml"],extensions:[".bcfzip"],artifactRef:"s.stdio.bcf@2.1/*"},{kindId:"s.stdio.binary.standard.raw.representation.document",shortId:"bin",aliases:[],mimes:["application/octet-stream"],extensions:[".bin"],artifactRef:"s.stdio.binary@raw/*"},{kindId:"s.stdio.csv.standard.rfc4180.representation.document",shortId:"csv",aliases:[],mimes:["text/csv"],extensions:[".csv"],artifactRef:"s.stdio.csv@rfc4180/*"},{kindId:"s.stdio.step.standard.ap214.representation.document",shortId:"step",aliases:[],mimes:["model/step"],extensions:[".step",".stp"],artifactRef:"s.stdio.step@ap214/*"},{kindId:"s.stdio.tsv.standard.iana.representation.document",shortId:"tsv",aliases:[],mimes:["text/tab-separated-values"],extensions:[".tsv"],artifactRef:"s.stdio.tsv@iana/*"},{kindId:"s.stdio.xlsx.standard.ecma-376.representation.document",shortId:"xlsx",aliases:[],mimes:["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],extensions:[".xlsx"],artifactRef:"s.stdio.xlsx@ecma-376/*",package:{mainPartContentTypes:["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"],dialects:[{artifactRef:"s.stdio.xlsx@ecma-376/strict",namespace:"http://purl.oclc.org/ooxml/spreadsheetml/main"},{artifactRef:"s.stdio.xlsx@ecma-376/transitional",namespace:"http://schemas.openxmlformats.org/spreadsheetml/2006/main"}]}},{kindId:"s.stdio.pdf.standard.1-7.representation.document",shortId:"pdf",aliases:[],mimes:["application/pdf"],extensions:[".pdf"],artifactRef:"s.stdio.pdf@1.7/*",revisions:[{kindId:"s.stdio.pdf.standard.1-7.representation.document",artifactRef:"s.stdio.pdf@1.7/*",sniff:null},{kindId:"s.stdio.pdf.standard.1-4.representation.document",artifactRef:"s.stdio.pdf@1.4/*",sniff:null}]},{kindId:"s.stdio.idml.standard.8-0.representation.document",shortId:"idml",aliases:[],mimes:["application/vnd.adobe.indesign-idml-package"],extensions:[".idml"],artifactRef:"s.stdio.idml@8.0/*"},{kindId:"s.stdio.docx.standard.ecma-376.representation.document",shortId:"docx",aliases:[],mimes:["application/vnd.openxmlformats-officedocument.wordprocessingml.document"],extensions:[".docx"],artifactRef:"s.stdio.docx@ecma-376/*"},{kindId:"s.stdio.md.standard.commonmark.representation.document",shortId:"md",aliases:[],mimes:["text/markdown"],extensions:[".md",".markdown"],artifactRef:"s.stdio.md@commonmark/*"},{kindId:"s.stdio.xml.standard.1-0.representation.document",shortId:"xml",aliases:[],mimes:["application/xml"],extensions:[".xml"],artifactRef:"s.stdio.xml@1.0/*"},{kindId:"s.stdio.png.standard.1-2.representation.document",shortId:"png",aliases:[],mimes:["image/png"],extensions:[".png"],artifactRef:"s.stdio.png@1.2/*"},{kindId:"s.stdio.jpg.standard.jfif-1-01.representation.document",shortId:"jpg",aliases:[],mimes:["image/jpeg"],extensions:[".jpg",".jpeg"],artifactRef:"s.stdio.jpg@jfif-1.01/*"},{kindId:"s.stdio.avi.standard.1-0.representation.document",shortId:"avi",aliases:[],mimes:["video/x-msvideo"],extensions:[".avi"],artifactRef:"s.stdio.avi@1.0/*"},{kindId:"s.stdio.pptx.standard.ecma-376.representation.document",shortId:"pptx",aliases:[],mimes:["application/vnd.openxmlformats-officedocument.presentationml.presentation"],extensions:[".pptx"],artifactRef:"s.stdio.pptx@ecma-376/*"},{kindId:"s.stdio.wav.standard.riff-pcm.representation.document",shortId:"wav",aliases:[],mimes:["audio/wav"],extensions:[".wav"],artifactRef:"s.stdio.wav@riff-pcm/*"},{kindId:"s.stdio.txt.standard.utf-8.representation.document",shortId:"txt",aliases:[],mimes:["text/plain"],extensions:[".txt"],artifactRef:"s.stdio.txt@utf-8/*"},{kindId:"s.stdio.stl.standard.ascii.representation.document",shortId:"stl",aliases:[],mimes:["model/stl"],extensions:[".stl"],artifactRef:"s.stdio.stl@ascii/*"},{kindId:"s.stdio.dwg.standard.ac1024.representation.document",shortId:"dwg",aliases:[],mimes:["image/vnd.dwg"],extensions:[".dwg"],artifactRef:"s.stdio.dwg@ac1024/*",revisions:[{kindId:"s.stdio.dwg.standard.ac1024.representation.document",artifactRef:"s.stdio.dwg@ac1024/*",sniff:{window:6,contains:["AC1024"]}},{kindId:"s.stdio.dwg.standard.ac1018.representation.document",artifactRef:"s.stdio.dwg@ac1018/*",sniff:{window:6,contains:["AC1018"]}}]},{kindId:"s.stdio.dxf.standard.r12.representation.document",shortId:"dxf",aliases:[],mimes:["image/vnd.dxf"],extensions:[".dxf"],artifactRef:"s.stdio.dxf@r12/*"},{kindId:"s.stdio.tiff.standard.6-0.representation.document",shortId:"tiff",aliases:[],mimes:["image/tiff"],extensions:[".tiff",".tif"],artifactRef:"s.stdio.tiff@6.0/*"},{kindId:"s.stdio.deflate.standard.rfc1950.representation.document",shortId:"zz",aliases:[],mimes:["application/zlib"],extensions:[".zz"],artifactRef:"s.stdio.deflate@rfc1950/*"},{kindId:"s.stdio.obj.standard.3-0.representation.document",shortId:"obj",aliases:[],mimes:["model/obj"],extensions:[".obj"],artifactRef:"s.stdio.obj@3.0/*"},{kindId:"s.stdio.gltf.standard.2-0.representation.document",shortId:"gltf",aliases:[],mimes:["model/gltf+json"],extensions:[".gltf"],artifactRef:"s.stdio.gltf@2.0/*"},{kindId:"s.stdio.gltf.standard.2-0.representation.binary",shortId:"glb",aliases:[],mimes:["model/gltf-binary"],extensions:[".glb"],artifactRef:"s.stdio.gltf@2.0/*"},{kindId:"s.stdio.ply.standard.1-0.representation.document",shortId:"ply",aliases:[],mimes:["model/ply"],extensions:[".ply"],artifactRef:"s.stdio.ply@1.0/*"},{kindId:"s.stdio.json.standard.rfc8259.representation.document",shortId:"json",aliases:[],mimes:["application/json"],extensions:[".json"],artifactRef:"s.stdio.json@rfc8259/*"},{kindId:"s.stdio.semio.standard.v1.representation.document",shortId:"semio",aliases:[],mimes:["application/vnd.semio"],extensions:[".semio"],artifactRef:"s.stdio.semio@v1/*"},{kindId:"s.stdio.bmp.standard.v3.representation.document",shortId:"bmp",aliases:[],mimes:["image/bmp"],extensions:[".bmp"],artifactRef:"s.stdio.bmp@v3/*"}],U={formats:D},m=U.formats,S=new Map(m.flatMap(e=>[[e.kindId,e.artifactRef],...(e.revisions??[]).map(i=>[i.kindId,i.artifactRef])])),q=new Map(m.map(e=>[e.kindId,(e.revisions??[]).flatMap(i=>i.sniff===null?[]:[{kindId:i.kindId,window:i.sniff.window,contains:i.sniff.contains}])])),B=new Map(m.flatMap(e=>e.package===void 0?[]:[[e.kindId,e.package]])),G=Object.freeze({descriptors:()=>m,artifactRefOf:e=>S.get(e),revisionsOf:e=>q.get(e)??[],packageOf:e=>B.get(e)}),V=[],x=[{pluginId:"block",directoryName:c("🧱️block"),packageId:"semio:block",packageName:"semio-hub-block-component",cratePath:"🌎️hub/🧩️compositions/🧱️block/🧩️component/📦️packages/🦀️rust",wasmOut:"semio_hub_block_component.wasm",role:"plugin",capabilities:["artifacts.write"],contributes:[],consumes:[],dependsOn:[],activationEvents:["on-artifact-kind:2d.block","on-artifact-kind:3d.block","on-artifact-kind:5d.block","on-artifact-kind:s.block.block2d","on-artifact-kind:s.block.block3d","on-artifact-kind:s.block.block5d","on-artifact-create:s.block.block2d","on-artifact-create:s.block.block3d","on-artifact-create:s.block.block5d"],extensionPoints:[],tags:["3d-artifacts"],executionMode:"isolated"},{pluginId:"draw",directoryName:c("🖍️draw"),packageId:"semio:draw",packageName:"semio-hub-draw-component",cratePath:"🌎️hub/🧩️compositions/🖍️draw/🧩️component/📦️packages/🦀️rust",wasmOut:"semio_hub_draw_component.wasm",role:"plugin",capabilities:["artifacts.write","artifact-write"],contributes:[],consumes:[],dependsOn:[],activationEvents:["on-artifact-kind:2d.drawing","on-artifact-kind:s.draw.drawing","on-artifact-create:s.draw.drawing"],extensionPoints:[],executionMode:"isolated"},{pluginId:"forms",directoryName:c("📋️forms"),packageId:"semio:forms",packageName:"semio-hub-forms-component",cratePath:"🌎️hub/🧩️compositions/📋️forms/🧩️component/📦️packages/🦀️rust",wasmOut:"semio_hub_forms_component.wasm",role:"plugin",capabilities:["artifacts.write"],contributes:[],consumes:["forms.questionKind"],dependsOn:[],activationEvents:["on-artifact-kind:form.dictionary","on-artifact-kind:s.forms.forms","on-artifact-create:s.forms.forms"],extensionPoints:[],executionMode:"isolated"},{pluginId:"gis",directoryName:c("🌍️gis"),packageId:"semio:gis",packageName:"semio-hub-gis-component",cratePath:"🌎️hub/🧩️compositions/🌍️gis/🧩️component/📦️packages/🦀️rust",wasmOut:"semio_hub_gis_component.wasm",role:"plugin",capabilities:["artifacts.write","shell.navigate"],contributes:["stdio.artifact-catalog.v1","semio.os.document-http-port/v1"],consumes:[],dependsOn:["stdio"],activationEvents:["on-artifact-kind:s.gis.gismap","on-artifact-kind:s.gis.gisterrain","on-artifact-create:s.gis.gismap","on-artifact-create:s.gis.gisterrain"],extensionPoints:[],tags:["3d-artifacts"],executionMode:"isolated"},{pluginId:"note",directoryName:c("🗒️note"),packageId:"semio:note",packageName:"semio-hub-note-component",cratePath:"🌎️hub/🧩️compositions/🗒️note/🧩️component/📦️packages/🦀️rust",wasmOut:"semio_hub_note_component.wasm",role:"plugin",capabilities:["artifacts.write"],contributes:[],consumes:[],dependsOn:[],activationEvents:["on-artifact-kind:s.note.note","on-artifact-create:s.note.note"],extensionPoints:[],executionMode:"isolated"},{pluginId:"raster",directoryName:c("🖨️raster"),packageId:"semio:raster",packageName:"semio-hub-raster-component",cratePath:"🌎️hub/🧩️compositions/🖨️raster/🧩️component/📦️packages/🦀️rust",wasmOut:"semio_hub_raster_component.wasm",role:"plugin",capabilities:["artifacts.write"],contributes:[],consumes:[],dependsOn:[],activationEvents:["on-artifact-kind:2d.raster","on-artifact-kind:s.raster.raster","on-artifact-create:s.raster.raster"],extensionPoints:[],executionMode:"isolated"},{pluginId:"shooting",directoryName:c("🎥️shooting"),packageId:"semio:shooting",packageName:"semio-hub-shooting-component",cratePath:"🌎️hub/🧩️compositions/🎥️shooting/🧩️component/📦️packages/🦀️rust",wasmOut:"semio_hub_shooting_component.wasm",role:"plugin",capabilities:["artifacts.write"],contributes:[],consumes:[],dependsOn:[],activationEvents:["on-artifact-kind:2d.shooting","on-artifact-kind:s.shooting.shooting","on-artifact-create:s.shooting.shooting"],extensionPoints:[],executionMode:"isolated"},{pluginId:"stdio",directoryName:c("🗄️stdio"),packageId:"semio:stdio",packageName:"semio-hub-stdio-component",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️component/📦️packages/🦀️rust",wasmOut:"semio_hub_stdio_component.wasm",role:"plugin",capabilities:["artifacts.write"],contributes:["stdio.artifact-catalog.v1"],consumes:[],dependsOn:[],activationEvents:["on-artifact-kind:s.stdio.md","on-artifact-create:s.stdio.md"],extensionPoints:[],tags:["stdio"],executionMode:"isolated"},{pluginId:"stdio-mesh",directoryName:c("🔺️stdio-mesh"),packageId:"semio:stdio-mesh",packageName:"semio-hub-stdio-mesh-component",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🔺️mesh/🧩️component/📦️packages/🦀️rust",wasmOut:"semio_hub_stdio_mesh_component.wasm",role:"plugin",capabilities:["artifacts.write"],contributes:["stdio.artifact-catalog.stdio-mesh"],consumes:[],dependsOn:["stdio"],activationEvents:["on-artifact-kind:s.stdio.gltf","on-artifact-kind:s.stdio.obj","on-artifact-kind:s.stdio.stl","on-artifact-kind:s.stdio.ply","on-artifact-kind:s.stdio.las","on-artifact-create:s.stdio.gltf","on-artifact-create:s.stdio.obj","on-artifact-create:s.stdio.stl","on-artifact-create:s.stdio.ply","on-artifact-create:s.stdio.las"],extensionPoints:[],tags:["stdio","3d-artifacts"],executionMode:"isolated"}],F=[],f=z({version:1,modules:[{pluginId:"animate",directoryName:"🎞️animate"},{pluginId:"architect",directoryName:"🏛️architect"},{pluginId:"bim",directoryName:"🏬️bim"},{pluginId:"block",directoryName:"🧱️block"},{pluginId:"cad",directoryName:"📐️cad"},{pluginId:"cad-extension-aec-building",directoryName:"🏢️cad-extension-aec-building"},{pluginId:"cad-extension-aec-building-energy",directoryName:"🔥️cad-extension-aec-building-energy"},{pluginId:"cad-extension-aec-building-structure",directoryName:"🏟️cad-extension-aec-building-structure"},{pluginId:"cad-extension-spatial-shape",directoryName:"🔷️cad-extension-spatial-shape"},{pluginId:"dag",directoryName:"🕸️dag"},{pluginId:"demonstrator",directoryName:"🎪️demonstrator"},{pluginId:"draw",directoryName:"🖍️draw"},{pluginId:"energy",directoryName:"🔋️energy"},{pluginId:"fem",directoryName:"🏗️fem"},{pluginId:"flow",directoryName:"🌊️flow"},{pluginId:"flow-extension-bim",directoryName:"🏘️flow-extension-bim"},{pluginId:"flow-extension-brep",directoryName:"🧊️flow-extension-brep"},{pluginId:"flow-extension-dictionary",directoryName:"📚️flow-extension-dictionary"},{pluginId:"flow-extension-draw",directoryName:"🎨️flow-extension-draw"},{pluginId:"flow-extension-list",directoryName:"📃️flow-extension-list"},{pluginId:"flow-extension-logic",directoryName:"🔀️flow-extension-logic"},{pluginId:"flow-extension-math",directoryName:"🧮️flow-extension-math"},{pluginId:"flow-extension-primitive",directoryName:"🔤️flow-extension-primitive"},{pluginId:"flow-extension-text",directoryName:"📝️flow-extension-text"},{pluginId:"forms",directoryName:"📋️forms"},{pluginId:"gis",directoryName:"🌍️gis"},{pluginId:"imperative",directoryName:"📜️imperative"},{pluginId:"imperative-extension-control",directoryName:"🎮️imperative-extension-control"},{pluginId:"imperative-extension-effect",directoryName:"📣️imperative-extension-effect"},{pluginId:"imperative-extension-logic",directoryName:"⚖️imperative-extension-logic"},{pluginId:"imperative-extension-math",directoryName:"➕️imperative-extension-math"},{pluginId:"imperative-extension-text",directoryName:"🔡️imperative-extension-text"},{pluginId:"layout",directoryName:"📏️layout"},{pluginId:"lowpoly",directoryName:"💠️lowpoly"},{pluginId:"mathematical",directoryName:"➗️mathematical"},{pluginId:"nest",directoryName:"🪺️nest"},{pluginId:"norm",directoryName:"📕️norm"},{pluginId:"norm-energy",directoryName:"📒️norm-energy"},{pluginId:"norm-eurocode",directoryName:"📗️norm-eurocode"},{pluginId:"norm-eurocode-materials",directoryName:"📙️norm-eurocode-materials"},{pluginId:"norm-eurocode-structural",directoryName:"📓️norm-eurocode-structural"},{pluginId:"note",directoryName:"🗒️note"},{pluginId:"playbook",directoryName:"📖️playbook"},{pluginId:"playbook-module-procedural",directoryName:"⚙️playbook-module-procedural"},{pluginId:"procedural",directoryName:"🌀️procedural"},{pluginId:"process",directoryName:"🏭️process"},{pluginId:"process-extension-concrete",directoryName:"🏙️process-extension-concrete"},{pluginId:"process-extension-metal",directoryName:"🔩️process-extension-metal"},{pluginId:"process-extension-robotic",directoryName:"🤖️process-extension-robotic"},{pluginId:"process-extension-wood",directoryName:"🪓️process-extension-wood"},{pluginId:"puzzle",directoryName:"🧩️puzzle"},{pluginId:"raster",directoryName:"🖨️raster"},{pluginId:"reasoning",directoryName:"💡️reasoning"},{pluginId:"remodel",directoryName:"📸️remodel"},{pluginId:"sequence",directoryName:"🎬️sequence"},{pluginId:"shooting",directoryName:"🎥️shooting"},{pluginId:"sourcing",directoryName:"🪵️sourcing"},{pluginId:"sourcing-module-beams",directoryName:"🪜️sourcing-module-beams"},{pluginId:"sourcing-module-slabs",directoryName:"🧇️sourcing-module-slabs"},{pluginId:"sourcing-module-windows",directoryName:"🪟️sourcing-module-windows"},{pluginId:"space",directoryName:"🪐️space"},{pluginId:"stdio",directoryName:"🗄️stdio"},{pluginId:"stdio-bim",directoryName:"🏠️stdio-bim"},{pluginId:"stdio-binary",directoryName:"🔢️stdio-binary"},{pluginId:"stdio-cad",directoryName:"🛠️stdio-cad"},{pluginId:"stdio-documents",directoryName:"📑️stdio-documents"},{pluginId:"stdio-image",directoryName:"🖼️stdio-image"},{pluginId:"stdio-media",directoryName:"🎵️stdio-media"},{pluginId:"stdio-mesh",directoryName:"🔺️stdio-mesh"},{pluginId:"stdio-office",directoryName:"💼️stdio-office"},{pluginId:"stdio-pdf",directoryName:"📘️stdio-pdf"},{pluginId:"stdio-semio",directoryName:"🧿️stdio-semio"},{pluginId:"stdio-text",directoryName:"🔠️stdio-text"},{pluginId:"stdio-video",directoryName:"📹️stdio-video"},{pluginId:"trinity",directoryName:"🔱️trinity"},{pluginId:"vcs",directoryName:"🌿️vcs"},{pluginId:"wfc",directoryName:"🀄️wfc"},{pluginId:"writer",directoryName:"✒️writer"}]});x.map(e=>({pluginId:e.pluginId,moduleUrl:`${w}/${h(e.pluginId,f)}/${g}`}));const $=e=>`${w}/${h(e,f)}/${g}`,Q=e=>`${R}/${h(e,f)}/${g}`,X=[{variant:"aggregator",pluginId:"puzzle",cratePath:"🌎️hub/🧩️compositions/🧩️puzzle/🧩️component/📦️packages/🦀️rust",app:"s.puzzle.puzzle3d@1/*#editor",brand:"entwerfen-mit-bestand-aggregator",devContribution:"♻️mit-bestand/🧺️demonstrator/🐚️shell/🧬️schema/🔣️.json",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:["mit-bestand","entwerfen-mit-bestand"],ports:{react:6023,wgpu:6123},examples:["capsule-dream","concrete-forest","demo-session","nakagin-capsule-tower"],engines:[],assets:[{kind:"mesh-collection",route:"/mesh",catalog:"🧰️framework/🔨️modules/🖼️assets/🥽️mesh/📇️catalog.json"},{kind:"static-dir",route:"/infinite-assets",root:"🧰️framework/🛍️products/💻️os/🔨️modules/♾️infinite/🖼️assets"}]},{variant:"animate",pluginId:"animate",cratePath:"🌎️hub/🧩️compositions/🎞️animate/🧩️component/📦️packages/🦀️rust",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:[],ports:{react:6051,wgpu:6151},examples:["demo","demo-session"],engines:[],assets:[]},{variant:"architect",pluginId:"architect",cratePath:"🌎️hub/🧩️compositions/🏛️architect/🧩️component/📦️packages/🦀️rust",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:[],ports:{react:6088,wgpu:6188},examples:["demo","demo-session"],engines:[],assets:[]},{variant:"aussuchen",pluginId:"demonstrator",cratePath:"🌎️hub/🧩️compositions/🎪️demonstrator/🧩️component/📦️packages/🦀️rust",app:"s.sourcing.curation@1/*#editor",brand:"entwerfen-mit-bestand-aussuchen",devContribution:"♻️mit-bestand/🧺️demonstrator/🐚️shell/🧬️schema/🔣️.json",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:["entwerfen-mit-bestand-aussuchen"],ports:{react:6030,wgpu:6130},examples:["concrete-forest","demo","demo-session","texts"],engines:[],assets:[]},{variant:"bearbeiten",pluginId:"demonstrator",cratePath:"🌎️hub/🧩️compositions/🎪️demonstrator/🧩️component/📦️packages/🦀️rust",app:"s.process.process3d@1/*#editor",brand:"entwerfen-mit-bestand-bearbeiten",devContribution:"♻️mit-bestand/🧺️demonstrator/🐚️shell/🧬️schema/🔣️.json",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:["entwerfen-mit-bestand-bearbeiten"],ports:{react:6031,wgpu:6131},examples:["concrete-forest","demo","demo-session","texts"],engines:[],assets:[]},{variant:"bim",pluginId:"bim",cratePath:"🌎️hub/🧩️compositions/🏙️bim/🧩️component/📦️packages/🦀️rust",app:"s.bim.model@1/*#editor",devContribution:"✏️s/🧑‍💻dev/🎭️variants/🏙️bim/🧬️schema/🔣️.json",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:[],ports:{react:6302,wgpu:6402},examples:["demo","house","office","checks"],engines:[],assets:[]},{variant:"bitmap",pluginId:"wfc",cratePath:"🌎️hub/🧩️compositions/🀄️wfc/🧩️component/📦️packages/🦀️rust",app:"s.wfc.bitmap@1/*#editor",devContribution:"✏️s/🧑‍💻dev/🎭️variants/🀄️wfc/🧬️schema/🔣️.json",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:["wfc bitmap"],ports:{react:6041,wgpu:6141},examples:["flowers-24","terrain","hex-ring","terrain-ring","tower-stack","rooms-16","two-room-corridor","pipes","blocks","wall-roof-facade-strip","pipes-3d"],engines:[],assets:[]},{variant:"block2d",pluginId:"block",cratePath:"🌎️hub/🧩️compositions/🧱️block/🧩️component/📦️packages/🦀️rust",app:"s.block.block2d@1/*#editor",devContribution:"✏️s/🧑‍💻dev/🎭️variants/🧱️block/🧬️schema/🔣️.json",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:["block 2d"],ports:{react:6024,wgpu:6124},examples:["hexagonal-cut-concrete-forest-right","hexagonal-cut-concrete-forest-left"],engines:[],assets:[{kind:"mesh-collection",route:"/mesh",catalog:"🧰️framework/🔨️modules/🖼️assets/🥽️mesh/📇️catalog.json"}]},{variant:"block3d",pluginId:"block",cratePath:"🌎️hub/🧩️compositions/🧱️block/🧩️component/📦️packages/🦀️rust",app:"s.block.block3d@1/*#editor",devContribution:"✏️s/🧑‍💻dev/🎭️variants/🧱️block/🧬️schema/🔣️.json",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:["block 3d"],ports:{react:6025,wgpu:6125},examples:["hexagonal-cut-concrete-forest-left","nakagin-capsule"],engines:[],assets:[{kind:"mesh-collection",route:"/mesh",catalog:"🧰️framework/🔨️modules/🖼️assets/🥽️mesh/📇️catalog.json"}]},{variant:"block5d",pluginId:"block",cratePath:"🌎️hub/🧩️compositions/🧱️block/🧩️component/📦️packages/🦀️rust",app:"s.block.block5d@1/*#editor",devContribution:"✏️s/🧑‍💻dev/🎭️variants/🧱️block/🧬️schema/🔣️.json",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:["block 5d"],ports:{react:6026,wgpu:6126},examples:["hexagonal-cut-concrete-forest-left","nakagin-capsule"],engines:[],assets:[{kind:"mesh-collection",route:"/mesh",catalog:"🧰️framework/🔨️modules/🖼️assets/🥽️mesh/📇️catalog.json"}]},{variant:"cad",pluginId:"cad",cratePath:"🌎️hub/🧩️compositions/📐️cad/🧩️component/📦️packages/🦀️rust",app:"s.cad.cad@1/*#editor",devContribution:"✏️s/🧑‍💻dev/🎭️variants/📐️cad/🧬️schema/🔣️.json",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:[],ports:{react:6020,wgpu:6120},viewerPath:"/?plugin=cad&role=viewer",examples:["demo","demo-session"],engines:["./✏️s/🔨️modules/🌐️spatial-kernel/⚙️engine/🧠️semio/🌊️session/📦️packages/🦀️rust","./✏️s/🧑‍💻dev/📐️cad/📦️packages/🦀️rust"],assets:[{kind:"static-dir",route:"/cad-assets",root:"✏️s/🔌️plugins/📐️cad/🗿️artifacts/📐️cad/🏅️standards/🔖️1/🪆️subsets/✳️any/📚️examples/🖼️assets"}]},{variant:"dag",pluginId:"dag",cratePath:"🌎️hub/🧩️compositions/🕸️dag/🧩️component/📦️packages/🦀️rust",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:[],ports:{react:6017,wgpu:6117},examples:["demo","demo-session"],engines:[],assets:[]},{variant:"demonstrator",pluginId:"demonstrator",cratePath:"🌎️hub/🧩️compositions/🎪️demonstrator/🧩️component/📦️packages/🦀️rust",app:"s.demonstrator.playground@1/*#editor",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:[],ports:{react:6107,wgpu:6207},examples:["concrete-forest","demo","demo-session","texts"],engines:[],assets:[]},{variant:"din16798",pluginId:"norm",cratePath:"🌎️hub/🧩️compositions/📕️norm/🧩️component/📦️packages/🦀️rust",app:"s.norm.din16798@1/*#editor",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:[],ports:{react:6092,wgpu:6192},viewerPath:"/?plugin=din16798&role=viewer",examples:["multi-fail-noncompliant","noncompliant-office","overloaded-footbridge","seismic-multipart-fail","seismic-rc-frame-fail","compliant-detached","heb240-compliant","cooled-office","blatt-16-fail","blatt-19-fail","blatt-3-fail","blatt-4-fail","blatt-5-fail","blatt-53-fail","blatt-6-fail","blatt-60-fail","blatt-7-fail","blatt-8-fail","failing","failing-blatt-4-to-19","failing-under-reinforced","multi-fail-masonry","multi-fail-timber","noncompliant-detached","composite-bridge-girder","glulam-footbridge","nonconforming","demo","demo-session","failing-thin-insulation","compliant","noncompliant-multi-fail","aluminium-roof-purlin","glulam-floor-beam","residential-method3","accidental-seismic-compliant","accidental-seismic-failing","compliant-office","compliant-office-frame","compliant-two-zone","composite-floor-beam","composite-floor-beam-failing","de-office-compliant","fatigue-compliant","fatigue-failing","high-consequence-office","road-bridge-compliant","road-bridge-failing","seismic-multipart","seismic-rc-frame","failing-prestressed-beam","blatt-16","blatt-19","blatt-22","blatt-3","blatt-3-to-8","blatt-4","blatt-5","blatt-53","blatt-6","blatt-60","blatt-7","blatt-8","ifc-box","high-strength-connection","noncompliant","broken","liquid-retaining-fem-anchor","subjects","loadbearing-wall","compliant-prestressed-beam"],engines:[],assets:[]},{variant:"din18599",pluginId:"norm-energy",cratePath:"🌎️hub/🧩️compositions/📕️norm/🧩️extensions/📒️energy/🧩️component/📦️packages/🦀️rust",app:"s.norm-energy.din18599@1/*#editor",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:[],ports:{react:6093,wgpu:6193},viewerPath:"/?plugin=din18599&role=viewer",examples:[],engines:[],assets:[]},{variant:"din4108",pluginId:"norm",cratePath:"🌎️hub/🧩️compositions/📕️norm/🧩️component/📦️packages/🦀️rust",app:"s.norm.din4108@1/*#editor",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:[],ports:{react:6091,wgpu:6191},viewerPath:"/?plugin=din4108&role=viewer",examples:["multi-fail-noncompliant","noncompliant-office","overloaded-footbridge","seismic-multipart-fail","seismic-rc-frame-fail","compliant-detached","heb240-compliant","cooled-office","blatt-16-fail","blatt-19-fail","blatt-3-fail","blatt-4-fail","blatt-5-fail","blatt-53-fail","blatt-6-fail","blatt-60-fail","blatt-7-fail","blatt-8-fail","failing","failing-blatt-4-to-19","failing-under-reinforced","multi-fail-masonry","multi-fail-timber","noncompliant-detached","composite-bridge-girder","glulam-footbridge","nonconforming","demo","demo-session","failing-thin-insulation","compliant","noncompliant-multi-fail","aluminium-roof-purlin","glulam-floor-beam","residential-method3","accidental-seismic-compliant","accidental-seismic-failing","compliant-office","compliant-office-frame","compliant-two-zone","composite-floor-beam","composite-floor-beam-failing","de-office-compliant","fatigue-compliant","fatigue-failing","high-consequence-office","road-bridge-compliant","road-bridge-failing","seismic-multipart","seismic-rc-frame","failing-prestressed-beam","blatt-16","blatt-19","blatt-22","blatt-3","blatt-3-to-8","blatt-4","blatt-5","blatt-53","blatt-6","blatt-60","blatt-7","blatt-8","ifc-box","high-strength-connection","noncompliant","broken","liquid-retaining-fem-anchor","subjects","loadbearing-wall","compliant-prestressed-beam"],engines:[],assets:[]},{variant:"draw",pluginId:"draw",cratePath:"🌎️hub/🧩️compositions/🖍️draw/🧩️component/📦️packages/🦀️rust",app:"s.draw.drawing@1/*#editor",devContribution:"✏️s/🧑‍💻dev/🎭️variants/🖍️draw/🧬️schema/🔣️.json",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:[],ports:{react:6064,wgpu:6164},examples:["demo"],engines:[],assets:[]},{variant:"en1990",pluginId:"norm-eurocode",cratePath:"🌎️hub/🧩️compositions/📕️norm/🧩️extensions/📗️eurocode/🧩️component/📦️packages/🦀️rust",app:"s.norm-eurocode.en1990@1/*#editor",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:[],ports:{react:6094,wgpu:6194},examples:[],engines:[],assets:[]},{variant:"en1991",pluginId:"norm-eurocode",cratePath:"🌎️hub/🧩️compositions/📕️norm/🧩️extensions/📗️eurocode/🧩️component/📦️packages/🦀️rust",app:"s.norm-eurocode.en1991@1/*#editor",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:[],ports:{react:6095,wgpu:6195},examples:[],engines:[],assets:[]},{variant:"en1992",pluginId:"norm-eurocode-structural",cratePath:"🌎️hub/🧩️compositions/📕️norm/🧩️extensions/📓️eurocode-structural/🧩️component/📦️packages/🦀️rust",app:"s.norm-eurocode-structural.en1992@1/*#editor",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:[],ports:{react:6096,wgpu:6196},examples:[],engines:[],assets:[]},{variant:"en1993",pluginId:"norm-eurocode-structural",cratePath:"🌎️hub/🧩️compositions/📕️norm/🧩️extensions/📓️eurocode-structural/🧩️component/📦️packages/🦀️rust",app:"s.norm-eurocode-structural.en1993@1/*#editor",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:[],ports:{react:6097,wgpu:6197},examples:[],engines:[],assets:[]},{variant:"en1994",pluginId:"norm-eurocode-structural",cratePath:"🌎️hub/🧩️compositions/📕️norm/🧩️extensions/📓️eurocode-structural/🧩️component/📦️packages/🦀️rust",app:"s.norm-eurocode-structural.en1994@1/*#editor",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:[],ports:{react:6098,wgpu:6198},examples:[],engines:[],assets:[]},{variant:"en1995",pluginId:"norm-eurocode-materials",cratePath:"🌎️hub/🧩️compositions/📕️norm/🧩️extensions/📙️eurocode-materials/🧩️component/📦️packages/🦀️rust",app:"s.norm-eurocode-materials.en1995@1/*#editor",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:[],ports:{react:6099,wgpu:6199},examples:[],engines:[],assets:[]},{variant:"en1996",pluginId:"norm-eurocode-materials",cratePath:"🌎️hub/🧩️compositions/📕️norm/🧩️extensions/📙️eurocode-materials/🧩️component/📦️packages/🦀️rust",app:"s.norm-eurocode-materials.en1996@1/*#editor",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:[],ports:{react:6100,wgpu:6200},examples:[],engines:[],assets:[]},{variant:"en1997",pluginId:"norm-eurocode",cratePath:"🌎️hub/🧩️compositions/📕️norm/🧩️extensions/📗️eurocode/🧩️component/📦️packages/🦀️rust",app:"s.norm-eurocode.en1997@1/*#editor",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:[],ports:{react:6101,wgpu:6201},examples:[],engines:[],assets:[]},{variant:"en1998",pluginId:"norm-eurocode",cratePath:"🌎️hub/🧩️compositions/📕️norm/🧩️extensions/📗️eurocode/🧩️component/📦️packages/🦀️rust",app:"s.norm-eurocode.en1998@1/*#editor",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:[],ports:{react:6102,wgpu:6202},examples:[],engines:[],assets:[]},{variant:"en1999",pluginId:"norm-eurocode-materials",cratePath:"🌎️hub/🧩️compositions/📕️norm/🧩️extensions/📙️eurocode-materials/🧩️component/📦️packages/🦀️rust",app:"s.norm-eurocode-materials.en1999@1/*#editor",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:[],ports:{react:6103,wgpu:6203},examples:[],engines:[],assets:[]},{variant:"energy",pluginId:"energy",cratePath:"🌎️hub/🧩️compositions/🔋️energy/🧩️component/📦️packages/🦀️rust",app:"s.energy.model@1/*#editor",devContribution:"✏️s/🧑‍💻dev/🎭️variants/🔋️energy/🧬️schema/🔣️.json",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:[],ports:{react:6106,wgpu:6206},examples:["demo","bestest-600","bestest-610","bestest-620","bestest-630","bestest-640","bestest-650","bestest-900","bestest-910","bestest-920","bestest-930","bestest-940","bestest-950"],engines:[],assets:[]},{variant:"fem2d",pluginId:"fem",cratePath:"🌎️hub/🧩️compositions/🏗️fem/🧩️component/📦️packages/🦀️rust",app:"s.fem.fem2d@1/*#editor",devContribution:"✏️s/🧑‍💻dev/🎭️variants/🏗️fem/🧬️schema/🔣️.json",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:["fem 2d"],ports:{react:6086,wgpu:6186},examples:["concrete-forest","demo","demo-session","house"],engines:[],assets:[]},{variant:"fem3d",pluginId:"fem",cratePath:"🌎️hub/🧩️compositions/🏗️fem/🧩️component/📦️packages/🦀️rust",app:"s.fem.fem3d@1/*#editor",devContribution:"✏️s/🧑‍💻dev/🎭️variants/🏗️fem/🧬️schema/🔣️.json",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",distDir:"✏️s/🔌️plugins/🏗️fem/dist",aliases:["fem 3d"],ports:{react:6087,wgpu:6187},examples:["concrete-forest","demo","demo-session","house"],engines:[],assets:[]},{variant:"flow",pluginId:"flow",guests:["note"],cratePath:"🌎️hub/🧩️compositions/🌊️flow/🧩️component/📦️packages/🦀️rust",app:"s.flow.flow@1/*#editor",devContribution:"✏️s/🧑‍💻dev/🎭️variants/🌊️flow/🧬️schema/🔣️.json",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:[],ports:{react:6016,wgpu:6116},examples:["demo","demo-session"],engines:["./🧰️framework/🛍️products/💻️os/🔨️modules/🌊️flow/🎁️browser-package/📦️packages/🦀️rust"],assets:[]},{variant:"forms",pluginId:"forms",cratePath:"🌎️hub/🧩️compositions/📋️forms/🧩️component/📦️packages/🦀️rust",app:"s.forms.forms@1/*#editor",devContribution:"✏️s/🧑‍💻dev/🎭️variants/📋️forms/🧬️schema/🔣️.json",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:[],ports:{react:6058,wgpu:6158},examples:["demo","column"],engines:[],assets:[]},{variant:"generation2d",pluginId:"procedural",cratePath:"🌎️hub/🧩️compositions/🌀️procedural/🧩️component/📦️packages/🦀️rust",app:"s.procedural.generation2d@1/*#editor",devContribution:"✏️s/🧑‍💻dev/🎭️variants/🌀️procedural/🧬️schema/🔣️.json",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:["procedural 2d"],ports:{react:6021,wgpu:6121},viewerPath:"/?plugin=generation2d&role=viewer",examples:["hexagonal-mushroom-column","sphere-cut-with-torus","demo","demo-session","box-shell-preview","box-fillet-preview","catalogue","rectangle-extrude-volume","mesh-workbench","sphere-box-fuse","face-sweep-extrude","rectangle-wire-preview"],engines:[],assets:[]},{variant:"generation3d",pluginId:"procedural",cratePath:"🌎️hub/🧩️compositions/🌀️procedural/🧩️component/📦️packages/🦀️rust",app:"s.procedural.generation3d@1/*#editor",devContribution:"✏️s/🧑‍💻dev/🎭️variants/🌀️procedural/🧬️schema/🔣️.json",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:["procedural 3d"],ports:{react:6018,wgpu:6118},viewerPath:"/?plugin=generation3d&role=viewer",examples:["hexagonal-mushroom-column","sphere-cut-with-torus","demo","demo-session","box-shell-preview","box-fillet-preview","catalogue","rectangle-extrude-volume","mesh-workbench","sphere-box-fuse","face-sweep-extrude","rectangle-wire-preview"],engines:[],assets:[]},{variant:"generator",pluginId:"procedural",cratePath:"🌎️hub/🧩️compositions/🌀️procedural/🧩️component/📦️packages/🦀️rust",app:"s.procedural.generation3d@1/*#editor",brand:"entwerfen-mit-bestand-generator",devContribution:"♻️mit-bestand/🧺️demonstrator/🐚️shell/🧬️schema/🔣️.json",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:["entwerfen-mit-bestand-generator"],ports:{react:6027,wgpu:6127},examples:["hexagonal-mushroom-column","sphere-cut-with-torus","demo","demo-session","box-shell-preview","box-fillet-preview","catalogue","rectangle-extrude-volume","mesh-workbench","sphere-box-fuse","face-sweep-extrude","rectangle-wire-preview"],engines:[],assets:[]},{variant:"gis2d",pluginId:"gis",cratePath:"🌎️hub/🧩️compositions/🌍️gis/🧩️component/📦️packages/🦀️rust",app:"s.gis.gismap@1/*#editor",devContribution:"✏️s/🧑‍💻dev/🎭️variants/🌍️gis/🧬️schema/🗺️map.json",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",nativeHost:{cratePath:"✏️s/🧑‍💻dev/🎭️variants/🌍️gis/💡️services/📦️packages/🦀️rust",project:"@semio-tech/s-gis-services-native",package:"semio-s-dev-gis-services",binary:"semio-s-gis-services-native",target:"native-build"},mcpHost:{cratePath:"✏️s/🧑‍💻dev/🎭️variants/🌍️gis/💡️services/📦️packages/🦀️rust",project:"@semio-tech/s-gis-services-native",package:"semio-s-dev-gis-services",binary:"semio-s-gis-services-mcp",target:"mcp-build"},aliases:["gis 2d"],ports:{react:6040,wgpu:6140},viewerPath:"/?plugin=gis2d&role=viewer",examples:["demo"],engines:["./🧰️framework/🔨️modules/🗺️surface/📦️packages/🦀️rust"],assets:[{kind:"tile-proxy",route:"/osm",upstream:"https://tile.openstreetmap.org/{z}/{x}/{y}.png",cache:".🧬semio/🗺️map/osm-tiles",userAgent:"ComposeGisMapPlay/0.1 (+https://github.com/usalu/semio; dev playground)",maxZoom:19,staticDelivery:"direct"},{kind:"tile-proxy",route:"/vt",upstream:"https://tiles.openfreemap.org/planet",cache:".🧬semio/🗺️map/openfreemap-vt",userAgent:"ComposeGisMapPlay/0.1 (+https://github.com/usalu/semio; dev playground)",maxZoom:14,staticDelivery:"direct"}]},{variant:"gis3d",pluginId:"gis",cratePath:"🌎️hub/🧩️compositions/🌍️gis/🧩️component/📦️packages/🦀️rust",app:"s.gis.gisterrain@1/*#editor",devContribution:"✏️s/🧑‍💻dev/🎭️variants/🌍️gis/🧬️schema/🏔️terrain.json",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:["gis 3d"],ports:{react:6083,wgpu:6183},viewerPath:"/?plugin=gis3d&role=viewer",examples:["volcano-crater","demo","alpine-valley"],engines:["./🧰️framework/🔨️modules/🗺️surface/📦️packages/🦀️rust"],assets:[{kind:"tile-proxy",route:"/dem",upstream:"https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png",cache:".🧬semio/🗺️map/terrarium-dem",userAgent:"ComposeGisMapPlay/0.1 (+https://github.com/usalu/semio; dev playground)",maxZoom:15,staticDelivery:"direct"}]},{variant:"grid2d",pluginId:"wfc",cratePath:"🌎️hub/🧩️compositions/🀄️wfc/🧩️component/📦️packages/🦀️rust",app:"s.wfc.grid2d@1/*#editor",devContribution:"✏️s/🧑‍💻dev/🎭️variants/🀄️wfc/🧬️schema/🔣️.json",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:["wfc 2d grid"],ports:{react:6042,wgpu:6142},examples:["flowers-24","terrain","hex-ring","terrain-ring","tower-stack","rooms-16","two-room-corridor","pipes","blocks","wall-roof-facade-strip","pipes-3d"],engines:[],assets:[]},{variant:"grid3d",pluginId:"wfc",cratePath:"🌎️hub/🧩️compositions/🀄️wfc/🧩️component/📦️packages/🦀️rust",app:"s.wfc.grid3d@1/*#editor",devContribution:"✏️s/🧑‍💻dev/🎭️variants/🀄️wfc/🧬️schema/🔣️.json",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:["wfc 3d grid"],ports:{react:6044,wgpu:6144},examples:["flowers-24","terrain","hex-ring","terrain-ring","tower-stack","rooms-16","two-room-corridor","pipes","blocks","wall-roof-facade-strip","pipes-3d"],engines:[],assets:[]},{variant:"home",pluginId:"space",cratePath:"🌎️hub/🧩️compositions/🪐️space/🧩️component/📦️packages/🦀️rust",app:"s.space.home@1/*#editor",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:[],ports:{react:6108,wgpu:6208},viewerPath:"/?plugin=home&role=viewer",examples:["demo","demo-session"],engines:[],assets:[]},{variant:"imperative",pluginId:"imperative",cratePath:"🌎️hub/🧩️compositions/📜️imperative/🧩️component/📦️packages/🦀️rust",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:[],ports:{react:6076,wgpu:6176},examples:["demo","demo-session"],engines:[],assets:[]},{variant:"iso16757",pluginId:"norm",cratePath:"🌎️hub/🧩️compositions/📕️norm/🧩️component/📦️packages/🦀️rust",app:"s.norm.iso16757@1/*#editor",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:[],ports:{react:6104,wgpu:6204},viewerPath:"/?plugin=iso16757&role=viewer",examples:["multi-fail-noncompliant","noncompliant-office","overloaded-footbridge","seismic-multipart-fail","seismic-rc-frame-fail","compliant-detached","heb240-compliant","cooled-office","blatt-16-fail","blatt-19-fail","blatt-3-fail","blatt-4-fail","blatt-5-fail","blatt-53-fail","blatt-6-fail","blatt-60-fail","blatt-7-fail","blatt-8-fail","failing","failing-blatt-4-to-19","failing-under-reinforced","multi-fail-masonry","multi-fail-timber","noncompliant-detached","composite-bridge-girder","glulam-footbridge","nonconforming","demo","demo-session","failing-thin-insulation","compliant","noncompliant-multi-fail","aluminium-roof-purlin","glulam-floor-beam","residential-method3","accidental-seismic-compliant","accidental-seismic-failing","compliant-office","compliant-office-frame","compliant-two-zone","composite-floor-beam","composite-floor-beam-failing","de-office-compliant","fatigue-compliant","fatigue-failing","high-consequence-office","road-bridge-compliant","road-bridge-failing","seismic-multipart","seismic-rc-frame","failing-prestressed-beam","blatt-16","blatt-19","blatt-22","blatt-3","blatt-3-to-8","blatt-4","blatt-5","blatt-53","blatt-6","blatt-60","blatt-7","blatt-8","ifc-box","high-strength-connection","noncompliant","broken","liquid-retaining-fem-anchor","subjects","loadbearing-wall","compliant-prestressed-beam"],engines:[],assets:[]},{variant:"koordinator",pluginId:"cad",cratePath:"🌎️hub/🧩️compositions/📐️cad/🧩️component/📦️packages/🦀️rust",app:"s.cad.cad@1/*#editor",brand:"entwerfen-mit-bestand-koordinator",devContribution:"♻️mit-bestand/🧺️demonstrator/🐚️shell/🧬️schema/🔣️.json",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:["entwerfen-mit-bestand-koordinator"],ports:{react:6028,wgpu:6128},viewerPath:"/?plugin=koordinator&role=viewer",examples:["demo","demo-session"],engines:["./✏️s/🔨️modules/🌐️spatial-kernel/⚙️engine/🧠️semio/🌊️session/📦️packages/🦀️rust","./✏️s/🧑‍💻dev/📐️cad/📦️packages/🦀️rust"],assets:[{kind:"static-dir",route:"/cad-assets",root:"✏️s/🔌️plugins/📐️cad/🗿️artifacts/📐️cad/🏅️standards/🔖️1/🪆️subsets/✳️any/📚️examples/🖼️assets"}]},{variant:"layout",pluginId:"layout",cratePath:"🌎️hub/🧩️compositions/📏️layout/🧩️component/📦️packages/🦀️rust",app:"s.layout.layout@1/*#editor",devContribution:"✏️s/🧑‍💻dev/🎭️variants/📏️layout/🧬️schema/🔣️.json",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:[],ports:{react:6079,wgpu:6179},viewerPath:"/?plugin=layout&role=viewer",examples:["demo","demo-session","performance","brochure","linked-asset","tests","poster"],engines:[],assets:[]},{variant:"lowpoly",pluginId:"lowpoly",cratePath:"🌎️hub/🧩️compositions/💠️lowpoly/🧩️component/📦️packages/🦀️rust",app:"s.lowpoly.lowpoly@1/*#editor",devContribution:"✏️s/🧑‍💻dev/🎭️variants/💠️lowpoly/🧬️schema/🔣️.json",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:[],ports:{react:6078,wgpu:6178},examples:["empty-state","hexagonal-cut-concrete-forest-left","demo-session","gallery"],engines:[],assets:[]},{variant:"mathematical",pluginId:"mathematical",cratePath:"🌎️hub/🧩️compositions/➗️mathematical/🧩️component/📦️packages/🦀️rust",app:"s.mathematical.equation@1/*#editor",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:["math"],ports:{react:6084,wgpu:6184},examples:["demo","demo-session"],engines:[],assets:[]},{variant:"nest2d",pluginId:"nest",cratePath:"🌎️hub/🧩️compositions/🪺️nest/🧩️component/📦️packages/🦀️rust",app:"s.nest.nest2d@1/*#editor",devContribution:"✏️s/🧑‍💻dev/🎭️variants/🪺️nest/🧬️schema/🔣️.json",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:["nest 2d"],ports:{react:6046,wgpu:6146},examples:["leather-hide","sweatshirt-marker","mixed-carton-pallet","additive-build-volume","cabinet-panels","loaded-container"],engines:[],assets:[]},{variant:"nest3d",pluginId:"nest",cratePath:"🌎️hub/🧩️compositions/🪺️nest/🧩️component/📦️packages/🦀️rust",app:"s.nest.nest3d@1/*#editor",devContribution:"✏️s/🧑‍💻dev/🎭️variants/🪺️nest/🧬️schema/🔣️.json",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:["nest 3d"],ports:{react:6047,wgpu:6147},examples:["leather-hide","sweatshirt-marker","mixed-carton-pallet","additive-build-volume","cabinet-panels","loaded-container"],engines:[],assets:[]},{variant:"note",pluginId:"note",cratePath:"🌎️hub/🧩️compositions/🗒️note/🧩️component/📦️packages/🦀️rust",app:"s.note.note@1/*#editor",devContribution:"✏️s/🧑‍💻dev/🎭️variants/🗒️note/🧬️schema/🔣️.json",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:[],ports:{react:6080,wgpu:6180},examples:["demo"],engines:[],assets:[]},{variant:"playbook",pluginId:"playbook",cratePath:"🌎️hub/🧩️compositions/📖️playbook/🧩️component/📦️packages/🦀️rust",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:[],ports:{react:6085,wgpu:6185},examples:["demo","demo-session"],engines:[],assets:[]},{variant:"process3d",pluginId:"process",cratePath:"🌎️hub/🧩️compositions/🏭️process/🧩️component/📦️packages/🦀️rust",app:"s.process.process3d@1/*#editor",devContribution:"✏️s/🧑‍💻dev/🎭️variants/🏭️process/🧬️schema/🔣️.json",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:["process 3d"],ports:{react:6022,wgpu:6122},examples:["concrete-forest","demo","demo-session","texts"],engines:[],assets:[]},{variant:"puzzle2d",pluginId:"puzzle",cratePath:"🌎️hub/🧩️compositions/🧩️puzzle/🧩️component/📦️packages/🦀️rust",app:"s.puzzle.puzzle2d@1/*#editor",devContribution:"✏️s/🧑‍💻dev/🎭️variants/🧩️puzzle/🧬️schema/🔣️.json",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:["2d","puzzle 2d"],ports:{react:6012,wgpu:6112},viewerPath:"/?plugin=puzzle2d&role=viewer",examples:["capsule-dream","concrete-forest","demo-session","nakagin-capsule-tower"],engines:["./🌎️hub/🧩️compositions/🧩️puzzle/📦️packages/🦀️rust"],assets:[]},{variant:"puzzle3d",pluginId:"puzzle",cratePath:"🌎️hub/🧩️compositions/🧩️puzzle/🧩️component/📦️packages/🦀️rust",app:"s.puzzle.puzzle3d@1/*#editor",devContribution:"✏️s/🧑‍💻dev/🎭️variants/🧩️puzzle/🧬️schema/🔣️.json",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:["3d","puzzle 3d"],ports:{react:6013,wgpu:6113},viewerPath:"/?plugin=puzzle3d&role=viewer",examples:["capsule-dream","concrete-forest","demo-session","nakagin-capsule-tower"],engines:[],assets:[{kind:"mesh-collection",route:"/mesh",catalog:"🧰️framework/🔨️modules/🖼️assets/🥽️mesh/📇️catalog.json"},{kind:"static-dir",route:"/infinite-assets",root:"🧰️framework/🛍️products/💻️os/🔨️modules/♾️infinite/🖼️assets"}]},{variant:"puzzle5d",pluginId:"puzzle",cratePath:"🌎️hub/🧩️compositions/🧩️puzzle/🧩️component/📦️packages/🦀️rust",app:"s.puzzle.puzzle5d@1/*#editor",devContribution:"✏️s/🧑‍💻dev/🎭️variants/🧩️puzzle/🧬️schema/🔣️.json",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:["5d","puzzle 5d"],ports:{react:6014,wgpu:6114},viewerPath:"/?plugin=puzzle5d&role=viewer",examples:["capsule-dream","concrete-forest","demo-session","nakagin-capsule-tower"],engines:[],assets:[{kind:"mesh-collection",route:"/mesh",catalog:"🧰️framework/🔨️modules/🖼️assets/🥽️mesh/📇️catalog.json"},{kind:"static-dir",route:"/infinite-assets",root:"🧰️framework/🛍️products/💻️os/🔨️modules/♾️infinite/🖼️assets"}]},{variant:"raster",pluginId:"raster",cratePath:"🌎️hub/🧩️compositions/🖨️raster/🧩️component/📦️packages/🦀️rust",app:"s.raster.raster@1/*#editor",devContribution:"✏️s/🧑‍💻dev/🎭️variants/🖨️raster/🧬️schema/🔣️.json",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",nativeLaunchPolicy:"🌎️hub/🧩️compositions/🖨️raster/🎟️native-policy/🔣️.json",aliases:[],ports:{react:6060,wgpu:6160},viewerPath:"/?plugin=raster&role=viewer",examples:["sunset","demo","emblem-study"],engines:["./🧰️framework/🔨️modules/🗺️surface/📦️packages/🦀️rust"],assets:[]},{variant:"reasoning-wires",pluginId:"reasoning",cratePath:"🌎️hub/🧩️compositions/💡️reasoning/🧩️component/📦️packages/🦀️rust",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:["wires"],ports:{react:6015,wgpu:6115},examples:["demo","demo-session"],engines:[],assets:[]},{variant:"remodel",pluginId:"remodel",cratePath:"🌎️hub/🧩️compositions/📸️remodel/🧩️component/📦️packages/🦀️rust",app:"s.remodel.remodeling@1/*#editor",devContribution:"✏️s/🧑‍💻dev/🎭️variants/📸️remodel/🧬️schema/🔣️.json",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:[],ports:{react:6063,wgpu:6163},examples:["demo","demo-session","synthetic-orbit"],engines:[],assets:[]},{variant:"s",pluginId:"space",cratePath:"🌎️hub/🧩️compositions/🪐️space/🧩️component/📦️packages/🦀️rust",catalogDefault:!0,devContribution:"✏️s/🧑‍💻dev/🎭️variants/🌍️gis/🧬️schema/🔣️.json",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:[],ports:{react:6070,wgpu:6066},userPorts:{react:[6072,6073],wgpu:[6067,6068]},hub:"http://127.0.0.1:8787",dataDir:".🧬semio/🔗space/s-dev",userDataDir:".🧬semio/🔗space/s-user{N}",localOnly:!0,examples:["demo","demo-session"],engines:[],assets:[]},{variant:"sequence",pluginId:"sequence",cratePath:"🌎️hub/🧩️compositions/🎬️sequence/🧩️component/📦️packages/🦀️rust",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:[],ports:{react:6077,wgpu:6177},examples:["demo","demo-session"],engines:[],assets:[]},{variant:"shooting",pluginId:"shooting",cratePath:"🌎️hub/🧩️compositions/🎥️shooting/🧩️component/📦️packages/🦀️rust",app:"s.shooting.shooting@1/*#editor",devContribution:"✏️s/🧑‍💻dev/🎭️variants/🎥️shooting/🧬️schema/🔣️.json",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:[],ports:{react:6019,wgpu:6119},examples:["hexagonal-cut-concrete-forest-left"],engines:[],assets:[{kind:"mesh-collection",route:"/mesh",catalog:"🧰️framework/🔨️modules/🖼️assets/🥽️mesh/📇️catalog.json"}]},{variant:"sourcing",pluginId:"sourcing",cratePath:"🌎️hub/🧩️compositions/🪵️sourcing/🧩️component/📦️packages/🦀️rust",app:"s.sourcing.curation@1/*#editor",devContribution:"✏️s/🧑‍💻dev/🎭️variants/🪵️sourcing/🧬️schema/🔣️.json",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:["curation"],ports:{react:6081,wgpu:6181},examples:["demo","demo-session"],engines:[],assets:[{kind:"mesh-collection",route:"/mesh",catalog:"🧰️framework/🔨️modules/🖼️assets/🥽️mesh/📇️catalog.json"}]},{variant:"space",pluginId:"space",cratePath:"🌎️hub/🧩️compositions/🪐️space/🧩️component/📦️packages/🦀️rust",app:"s.space.space@1/*#editor",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:[],ports:{react:6109,wgpu:6209},viewerPath:"/?plugin=space&role=viewer",examples:["demo","demo-session"],engines:[],assets:[]},{variant:"stdio",pluginId:"stdio",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️component/📦️packages/🦀️rust",app:"s.stdio.md@commonmark/*#editor",aliases:["stdio markdown"],ports:{react:6110,wgpu:6210},examples:["demo"],engines:[],assets:[]},{variant:"stdio-avi",pluginId:"stdio-video",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🎬️video/🧩️component/📦️packages/🦀️rust",app:"s.stdio.avi@1.0/*#editor",aliases:["stdio avi"],ports:{react:6234,wgpu:6334},viewerPath:"/?plugin=stdio-avi&role=viewer",examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-bcf",pluginId:"stdio-bim",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🏠️bim/🧩️component/📦️packages/🦀️rust",app:"s.stdio.bcf@2.1/*#editor",aliases:["stdio bcf"],ports:{react:6250,wgpu:6350},viewerPath:"/?plugin=stdio-bcf&role=viewer",examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-binary",pluginId:"stdio-binary",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🔢️binary/🧩️component/📦️packages/🦀️rust",app:"s.stdio.binary@raw/*#editor",aliases:["stdio binary"],ports:{react:6296,wgpu:6396},viewerPath:"/?plugin=stdio-binary&role=viewer",examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-bmp",pluginId:"stdio-image",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🖼️image/🧩️component/📦️packages/🦀️rust",app:"s.stdio.bmp@v3/*#editor",aliases:["stdio bitmap"],ports:{react:6223,wgpu:6323},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-csv",pluginId:"stdio-office",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/💼️office/🧩️component/📦️packages/🦀️rust",app:"s.stdio.csv@rfc4180/*#editor",aliases:["stdio csv"],ports:{react:6212,wgpu:6312},viewerPath:"/?plugin=stdio-csv&role=viewer",examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-deflate",pluginId:"stdio-binary",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🔢️binary/🧩️component/📦️packages/🦀️rust",app:"s.stdio.deflate@rfc1950/*#editor",aliases:["stdio deflate"],ports:{react:6297,wgpu:6397},viewerPath:"/?plugin=stdio-deflate&role=viewer",examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-docx",pluginId:"stdio-documents",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/📄️documents/🧩️component/📦️packages/🦀️rust",app:"s.stdio.docx@ecma-376/*#editor",aliases:["stdio docx"],ports:{react:6266,wgpu:6366},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-docx-strict",pluginId:"stdio-documents",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/📄️documents/🧩️component/📦️packages/🦀️rust",app:"s.stdio.docx@ecma-376/strict#editor",aliases:["stdio docx strict"],ports:{react:6267,wgpu:6367},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-docx-transitional",pluginId:"stdio-documents",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/📄️documents/🧩️component/📦️packages/🦀️rust",app:"s.stdio.docx@ecma-376/transitional#editor",aliases:["stdio docx transitional"],ports:{react:6268,wgpu:6368},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-dwg-ac1018",pluginId:"stdio-cad",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🛠️cad/🧩️component/📦️packages/🦀️rust",app:"s.stdio.dwg@ac1018/*#editor",aliases:["stdio dwg ac1018"],ports:{react:6243,wgpu:6343},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-dwg-ac1024",pluginId:"stdio-cad",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🛠️cad/🧩️component/📦️packages/🦀️rust",app:"s.stdio.dwg@ac1024/*#editor",aliases:["stdio dwg ac1024"],ports:{react:6244,wgpu:6344},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-dxf",pluginId:"stdio-cad",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🛠️cad/🧩️component/📦️packages/🦀️rust",app:"s.stdio.dxf@r12/*#editor",aliases:["stdio dxf"],ports:{react:6242,wgpu:6342},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-epw",pluginId:"stdio-binary",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🔢️binary/🧩️component/📦️packages/🦀️rust",app:"s.stdio.epw@energyplus/*#editor",aliases:["stdio weather"],ports:{react:6300,wgpu:6400},viewerPath:"/?plugin=stdio-epw&role=viewer",examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-gif-87a",pluginId:"stdio-image",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🖼️image/🧩️component/📦️packages/🦀️rust",app:"s.stdio.gif@87a/*#editor",aliases:["stdio gif 87a"],ports:{react:6226,wgpu:6326},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-gif-89a",pluginId:"stdio-image",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🖼️image/🧩️component/📦️packages/🦀️rust",app:"s.stdio.gif@89a/*#editor",aliases:["stdio gif 89a"],ports:{react:6227,wgpu:6327},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-gltf",pluginId:"stdio-mesh",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🔺️mesh/🧩️component/📦️packages/🦀️rust",app:"s.stdio.gltf@2.0/*#editor",devContribution:"✏️s/🧑‍💻dev/🎭️variants/🧊️stdio-gltf/🧬️schema/🔣️.json",aliases:["stdio gltf"],ports:{react:6251,wgpu:6351},viewerPath:"/?plugin=stdio-gltf&role=viewer",examples:["material-balls","demo","lights-cameras","furnished-room","figure-skin","morph-weight"],engines:[],assets:[]},{variant:"stdio-html",pluginId:"stdio-text",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🔤️text/🧩️component/📦️packages/🦀️rust",app:"s.stdio.html@5/*#editor",aliases:["stdio html"],ports:{react:6218,wgpu:6318},viewerPath:"/?plugin=stdio-html&role=viewer",examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-idml",pluginId:"stdio-documents",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/📄️documents/🧩️component/📦️packages/🦀️rust",app:"s.stdio.idml@8.0/*#editor",aliases:["stdio idml"],ports:{react:6277,wgpu:6377},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-ifc-2x3",pluginId:"stdio-bim",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🏠️bim/🧩️component/📦️packages/🦀️rust",app:"s.stdio.ifc@2x3/*#editor",aliases:["stdio ifc 2x3"],ports:{react:6245,wgpu:6345},viewerPath:"/?plugin=stdio-ifc-2x3&role=viewer",examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-ifc-2x3-cobie",pluginId:"stdio-bim",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🏠️bim/🧩️component/📦️packages/🦀️rust",app:"s.stdio.ifc@2x3/cobie#editor",aliases:["stdio ifc cobie"],ports:{react:6246,wgpu:6346},viewerPath:"/?plugin=stdio-ifc-2x3-cobie&role=viewer",examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-ifc-2x3-cv20",pluginId:"stdio-bim",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🏠️bim/🧩️component/📦️packages/🦀️rust",app:"s.stdio.ifc@2x3/cv20#editor",aliases:["stdio ifc coordination view"],ports:{react:6247,wgpu:6347},viewerPath:"/?plugin=stdio-ifc-2x3-cv20&role=viewer",examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-ifc-2x3-sav",pluginId:"stdio-bim",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🏠️bim/🧩️component/📦️packages/🦀️rust",app:"s.stdio.ifc@2x3/sav#editor",aliases:["stdio ifc structural analysis view"],ports:{react:6248,wgpu:6348},viewerPath:"/?plugin=stdio-ifc-2x3-sav&role=viewer",examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-ifc-4",pluginId:"stdio-bim",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🏠️bim/🧩️component/📦️packages/🦀️rust",app:"s.stdio.ifc@4/*#editor",aliases:["stdio ifc 4"],ports:{react:6249,wgpu:6349},viewerPath:"/?plugin=stdio-ifc-4&role=viewer",examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-ifc-4x3",pluginId:"stdio-bim",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🏠️bim/🧩️component/📦️packages/🦀️rust",app:"s.stdio.ifc@4x3/*#editor",devContribution:"✏️s/🧑‍💻dev/🎭️variants/🏗️stdio-ifc/🧬️schema/🔣️.json",aliases:["stdio ifc 4x3"],ports:{react:6222,wgpu:6322},viewerPath:"/?plugin=stdio-ifc-4x3&role=viewer",examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-jpg",pluginId:"stdio-image",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🖼️image/🧩️component/📦️packages/🦀️rust",app:"s.stdio.jpg@jfif-1.01/*#editor",aliases:["stdio jpeg"],ports:{react:6220,wgpu:6320},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-jpg-baseline",pluginId:"stdio-image",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🖼️image/🧩️component/📦️packages/🦀️rust",app:"s.stdio.jpg@jfif-1.01/baseline#editor",aliases:["stdio baseline jpeg"],ports:{react:6221,wgpu:6321},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-json",pluginId:"stdio-text",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🔤️text/🧩️component/📦️packages/🦀️rust",app:"s.stdio.json@rfc8259/*#editor",aliases:["stdio json"],ports:{react:6214,wgpu:6314},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-json-i",pluginId:"stdio-text",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🔤️text/🧩️component/📦️packages/🦀️rust",app:"s.stdio.json@rfc8259/i-json#editor",aliases:["stdio i-json"],ports:{react:6215,wgpu:6315},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-las",pluginId:"stdio-mesh",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🔺️mesh/🧩️component/📦️packages/🦀️rust",app:"s.stdio.las@1.0/*#editor",aliases:["stdio las"],ports:{react:6255,wgpu:6355},examples:["demo"],engines:[],assets:[]},{variant:"stdio-mp3",pluginId:"stdio-media",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🎵️media/🧩️component/📦️packages/🦀️rust",app:"s.stdio.mp3@mpeg1-layer3/*#editor",aliases:["stdio mp3"],ports:{react:6232,wgpu:6332},viewerPath:"/?plugin=stdio-mp3&role=viewer",examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-mp4",pluginId:"stdio-video",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🎬️video/🧩️component/📦️packages/🦀️rust",app:"s.stdio.mp4@isobmff/*#editor",aliases:["stdio mp4"],ports:{react:6231,wgpu:6331},viewerPath:"/?plugin=stdio-mp4&role=viewer",examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-obj",pluginId:"stdio-mesh",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🔺️mesh/🧩️component/📦️packages/🦀️rust",app:"s.stdio.obj@3.0/*#editor",aliases:["stdio obj"],ports:{react:6252,wgpu:6352},examples:["demo"],engines:[],assets:[]},{variant:"stdio-pdf-1-4",pluginId:"stdio-pdf",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/📘️pdf/🧩️component/📦️packages/🦀️rust",app:"s.stdio.pdf@1.4/*#editor",aliases:["stdio pdf 1.4"],ports:{react:6257,wgpu:6357},viewerPath:"/?plugin=stdio-pdf-1-4&role=viewer",examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-pdf-1-4-a",pluginId:"stdio-pdf",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/📘️pdf/🧩️component/📦️packages/🦀️rust",app:"s.stdio.pdf@1.4/a#editor",aliases:["stdio pdf 1.4 archival"],ports:{react:6256,wgpu:6356},viewerPath:"/?plugin=stdio-pdf-1-4-a&role=viewer",examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-pdf-1-4-x",pluginId:"stdio-pdf",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/📘️pdf/🧩️component/📦️packages/🦀️rust",app:"s.stdio.pdf@1.4/x#editor",aliases:["stdio pdf 1.4 print"],ports:{react:6258,wgpu:6358},viewerPath:"/?plugin=stdio-pdf-1-4-x&role=viewer",examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-pdf-1-7",pluginId:"stdio-pdf",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/📘️pdf/🧩️component/📦️packages/🦀️rust",app:"s.stdio.pdf@1.7/*#editor",devContribution:"✏️s/🧑‍💻dev/🎭️variants/📘️stdio-pdf/🧬️schema/🔣️.json",aliases:["stdio pdf 1.7"],ports:{react:6260,wgpu:6360},viewerPath:"/?plugin=stdio-pdf-1-7&role=viewer",examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-pdf-1-7-a",pluginId:"stdio-pdf",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/📘️pdf/🧩️component/📦️packages/🦀️rust",app:"s.stdio.pdf@1.7/a#editor",aliases:["stdio pdf 1.7 archival"],ports:{react:6259,wgpu:6359},viewerPath:"/?plugin=stdio-pdf-1-7-a&role=viewer",examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-pdf-1-7-e",pluginId:"stdio-pdf",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/📘️pdf/🧩️component/📦️packages/🦀️rust",app:"s.stdio.pdf@1.7/e#editor",aliases:["stdio pdf engineering"],ports:{react:6261,wgpu:6361},viewerPath:"/?plugin=stdio-pdf-1-7-e&role=viewer",examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-pdf-1-7-h",pluginId:"stdio-pdf",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/📘️pdf/🧩️component/📦️packages/🦀️rust",app:"s.stdio.pdf@1.7/h#editor",aliases:["stdio pdf healthcare"],ports:{react:6262,wgpu:6362},viewerPath:"/?plugin=stdio-pdf-1-7-h&role=viewer",examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-pdf-1-7-ua",pluginId:"stdio-pdf",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/📘️pdf/🧩️component/📦️packages/🦀️rust",app:"s.stdio.pdf@1.7/ua#editor",aliases:["stdio pdf accessible"],ports:{react:6263,wgpu:6363},viewerPath:"/?plugin=stdio-pdf-1-7-ua&role=viewer",examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-pdf-1-7-vt",pluginId:"stdio-pdf",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/📘️pdf/🧩️component/📦️packages/🦀️rust",app:"s.stdio.pdf@1.7/vt#editor",aliases:["stdio pdf variable print"],ports:{react:6264,wgpu:6364},viewerPath:"/?plugin=stdio-pdf-1-7-vt&role=viewer",examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-pdf-1-7-x",pluginId:"stdio-pdf",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/📘️pdf/🧩️component/📦️packages/🦀️rust",app:"s.stdio.pdf@1.7/x#editor",aliases:["stdio pdf 1.7 print"],ports:{react:6265,wgpu:6365},viewerPath:"/?plugin=stdio-pdf-1-7-x&role=viewer",examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-ply",pluginId:"stdio-mesh",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🔺️mesh/🧩️component/📦️packages/🦀️rust",app:"s.stdio.ply@1.0/*#editor",aliases:["stdio ply"],ports:{react:6254,wgpu:6354},examples:["demo"],engines:[],assets:[]},{variant:"stdio-png",pluginId:"stdio-image",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🖼️image/🧩️component/📦️packages/🦀️rust",app:"s.stdio.png@1.2/*#editor",aliases:["stdio png"],ports:{react:6219,wgpu:6319},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-pptx",pluginId:"stdio-documents",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/📄️documents/🧩️component/📦️packages/🦀️rust",app:"s.stdio.pptx@ecma-376/*#editor",aliases:["stdio pptx"],ports:{react:6269,wgpu:6369},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-pptx-strict",pluginId:"stdio-documents",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/📄️documents/🧩️component/📦️packages/🦀️rust",app:"s.stdio.pptx@ecma-376/strict#editor",aliases:["stdio pptx strict"],ports:{react:6270,wgpu:6370},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-pptx-transitional",pluginId:"stdio-documents",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/📄️documents/🧩️component/📦️packages/🦀️rust",app:"s.stdio.pptx@ecma-376/transitional#editor",aliases:["stdio pptx transitional"],ports:{react:6271,wgpu:6371},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-semio",pluginId:"stdio-semio",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🧿️semio/🧩️component/📦️packages/🦀️rust",app:"s.stdio.semio@v1/*#editor",aliases:["stdio semio"],ports:{react:6286,wgpu:6386},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-semio-animation",pluginId:"stdio-semio",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🧿️semio/🧩️component/📦️packages/🦀️rust",app:"s.stdio.semio@v1/animation#editor",aliases:["stdio semio animation"],ports:{react:6285,wgpu:6385},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-semio-audio",pluginId:"stdio-semio",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🧿️semio/🧩️component/📦️packages/🦀️rust",app:"s.stdio.semio@v1/audio#editor",aliases:["stdio semio audio"],ports:{react:6287,wgpu:6387},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-semio-brep",pluginId:"stdio-semio",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🧿️semio/🧩️component/📦️packages/🦀️rust",app:"s.stdio.semio@v1/brep#editor",aliases:["stdio semio brep"],ports:{react:6276,wgpu:6376},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-semio-cad",pluginId:"stdio-semio",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🧿️semio/🧩️component/📦️packages/🦀️rust",app:"s.stdio.semio@v1/cad#editor",aliases:["stdio semio cad"],ports:{react:6288,wgpu:6388},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-semio-document",pluginId:"stdio-semio",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🧿️semio/🧩️component/📦️packages/🦀️rust",app:"s.stdio.semio@v1/document#editor",aliases:["stdio semio document"],ports:{react:6289,wgpu:6389},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-semio-drawing",pluginId:"stdio-semio",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🧿️semio/🧩️component/📦️packages/🦀️rust",app:"s.stdio.semio@v1/drawing#editor",aliases:["stdio semio drawing"],ports:{react:6278,wgpu:6378},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-semio-flow",pluginId:"stdio-semio",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🧿️semio/🧩️component/📦️packages/🦀️rust",app:"s.stdio.semio@v1/flow#editor",aliases:["stdio semio flow"],ports:{react:6290,wgpu:6390},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-semio-graph",pluginId:"stdio-semio",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🧿️semio/🧩️component/📦️packages/🦀️rust",app:"s.stdio.semio@v1/graph#editor",aliases:["stdio semio graph"],ports:{react:6279,wgpu:6379},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-semio-image",pluginId:"stdio-semio",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🧿️semio/🧩️component/📦️packages/🦀️rust",app:"s.stdio.semio@v1/image#editor",aliases:["stdio semio image"],ports:{react:6291,wgpu:6391},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-semio-kit",pluginId:"stdio-semio",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🧿️semio/🧩️component/📦️packages/🦀️rust",app:"s.stdio.semio@v1/kit#editor",aliases:["stdio semio kit"],ports:{react:6280,wgpu:6380},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-semio-mesh",pluginId:"stdio-semio",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🧿️semio/🧩️component/📦️packages/🦀️rust",app:"s.stdio.semio@v1/mesh#editor",aliases:["stdio semio mesh"],ports:{react:6281,wgpu:6381},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-semio-model",pluginId:"stdio-semio",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🧿️semio/🧩️component/📦️packages/🦀️rust",app:"s.stdio.semio@v1/model#editor",aliases:["stdio semio model"],ports:{react:6292,wgpu:6392},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-semio-object",pluginId:"stdio-semio",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🧿️semio/🧩️component/📦️packages/🦀️rust",app:"s.stdio.semio@v1/object#editor",aliases:["stdio semio object"],ports:{react:6282,wgpu:6382},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-semio-presentation",pluginId:"stdio-semio",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🧿️semio/🧩️component/📦️packages/🦀️rust",app:"s.stdio.semio@v1/presentation#editor",aliases:["stdio semio presentation"],ports:{react:6293,wgpu:6393},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-semio-table",pluginId:"stdio-semio",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🧿️semio/🧩️component/📦️packages/🦀️rust",app:"s.stdio.semio@v1/table#editor",aliases:["stdio semio table"],ports:{react:6283,wgpu:6383},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-semio-text",pluginId:"stdio-semio",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🧿️semio/🧩️component/📦️packages/🦀️rust",app:"s.stdio.semio@v1/text#editor",aliases:["stdio semio text"],ports:{react:6284,wgpu:6384},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-semio-value",pluginId:"stdio-semio",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🧿️semio/🧩️component/📦️packages/🦀️rust",app:"s.stdio.semio@v1/value#editor",aliases:["stdio semio value"],ports:{react:6294,wgpu:6394},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-semio-video",pluginId:"stdio-semio",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🧿️semio/🧩️component/📦️packages/🦀️rust",app:"s.stdio.semio@v1/video#editor",aliases:["stdio semio video"],ports:{react:6295,wgpu:6395},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-step",pluginId:"stdio-cad",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🛠️cad/🧩️component/📦️packages/🦀️rust",app:"s.stdio.step@ap214/*#editor",aliases:["stdio step"],ports:{react:6235,wgpu:6335},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-step-cc1",pluginId:"stdio-cad",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🛠️cad/🧩️component/📦️packages/🦀️rust",app:"s.stdio.step@ap214/cc1#editor",aliases:["stdio step cc1"],ports:{react:6236,wgpu:6336},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-step-cc2",pluginId:"stdio-cad",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🛠️cad/🧩️component/📦️packages/🦀️rust",app:"s.stdio.step@ap214/cc2#editor",aliases:["stdio step cc2"],ports:{react:6237,wgpu:6337},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-step-cc3",pluginId:"stdio-cad",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🛠️cad/🧩️component/📦️packages/🦀️rust",app:"s.stdio.step@ap214/cc3#editor",aliases:["stdio step cc3"],ports:{react:6238,wgpu:6338},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-step-cc4",pluginId:"stdio-cad",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🛠️cad/🧩️component/📦️packages/🦀️rust",app:"s.stdio.step@ap214/cc4#editor",aliases:["stdio step cc4"],ports:{react:6239,wgpu:6339},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-step-cc5",pluginId:"stdio-cad",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🛠️cad/🧩️component/📦️packages/🦀️rust",app:"s.stdio.step@ap214/cc5#editor",aliases:["stdio step cc5"],ports:{react:6240,wgpu:6340},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-step-cc6",pluginId:"stdio-cad",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🛠️cad/🧩️component/📦️packages/🦀️rust",app:"s.stdio.step@ap214/cc6#editor",aliases:["stdio step cc6"],ports:{react:6241,wgpu:6341},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-stl",pluginId:"stdio-mesh",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🔺️mesh/🧩️component/📦️packages/🦀️rust",app:"s.stdio.stl@ascii/*#editor",aliases:["stdio stl"],ports:{react:6253,wgpu:6353},examples:["demo"],engines:[],assets:[]},{variant:"stdio-svg",pluginId:"stdio-image",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🖼️image/🧩️component/📦️packages/🦀️rust",app:"s.stdio.svg@1.1/*#editor",aliases:["stdio svg"],ports:{react:6228,wgpu:6328},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-svg-basic",pluginId:"stdio-image",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🖼️image/🧩️component/📦️packages/🦀️rust",app:"s.stdio.svg@1.1/basic#editor",aliases:["stdio svg basic"],ports:{react:6229,wgpu:6329},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-svg-tiny",pluginId:"stdio-image",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🖼️image/🧩️component/📦️packages/🦀️rust",app:"s.stdio.svg@1.1/tiny#editor",aliases:["stdio svg tiny"],ports:{react:6230,wgpu:6330},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-tiff",pluginId:"stdio-image",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🖼️image/🧩️component/📦️packages/🦀️rust",app:"s.stdio.tiff@6.0/*#editor",aliases:["stdio tiff"],ports:{react:6224,wgpu:6324},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-tiff-baseline",pluginId:"stdio-image",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🖼️image/🧩️component/📦️packages/🦀️rust",app:"s.stdio.tiff@6.0/baseline#editor",aliases:["stdio baseline tiff"],ports:{react:6225,wgpu:6325},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-tsv",pluginId:"stdio-office",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/💼️office/🧩️component/📦️packages/🦀️rust",app:"s.stdio.tsv@iana/*#editor",aliases:["stdio tsv"],ports:{react:6213,wgpu:6313},viewerPath:"/?plugin=stdio-tsv&role=viewer",examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-txt",pluginId:"stdio-text",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🔤️text/🧩️component/📦️packages/🦀️rust",app:"s.stdio.txt@utf-8/*#editor",aliases:["stdio text"],ports:{react:6211,wgpu:6311},viewerPath:"/?plugin=stdio-txt&role=viewer",examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-wav",pluginId:"stdio-media",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🎵️media/🧩️component/📦️packages/🦀️rust",app:"s.stdio.wav@riff-pcm/*#editor",aliases:["stdio wave"],ports:{react:6233,wgpu:6333},viewerPath:"/?plugin=stdio-wav&role=viewer",examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-xlsx",pluginId:"stdio-office",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/💼️office/🧩️component/📦️packages/🦀️rust",app:"s.stdio.xlsx@ecma-376/*#editor",devContribution:"✏️s/🧑‍💻dev/🎭️variants/📕️stdio-xlsx/🧬️schema/🔣️.json",aliases:["stdio xlsx"],ports:{react:6272,wgpu:6372},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-xlsx-strict",pluginId:"stdio-office",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/💼️office/🧩️component/📦️packages/🦀️rust",app:"s.stdio.xlsx@ecma-376/strict#editor",devContribution:"✏️s/🧑‍💻dev/🎭️variants/📕️stdio-xlsx/🧬️schema/🔣️.json",aliases:["stdio xlsx strict"],ports:{react:6273,wgpu:6373},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-xlsx-transitional",pluginId:"stdio-office",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/💼️office/🧩️component/📦️packages/🦀️rust",app:"s.stdio.xlsx@ecma-376/transitional#editor",devContribution:"✏️s/🧑‍💻dev/🎭️variants/📕️stdio-xlsx/🧬️schema/🔣️.json",aliases:["stdio xlsx transitional"],ports:{react:6275,wgpu:6375},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-xml",pluginId:"stdio-text",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🔤️text/🧩️component/📦️packages/🦀️rust",app:"s.stdio.xml@1.0/*#editor",aliases:["stdio xml"],ports:{react:6216,wgpu:6316},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-xml-valid",pluginId:"stdio-text",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🔤️text/🧩️component/📦️packages/🦀️rust",app:"s.stdio.xml@1.0/valid#editor",aliases:["stdio valid xml"],ports:{react:6217,wgpu:6317},examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-zip",pluginId:"stdio-binary",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🔢️binary/🧩️component/📦️packages/🦀️rust",app:"s.stdio.zip@2.0/*#editor",aliases:["stdio zip"],ports:{react:6298,wgpu:6398},viewerPath:"/?plugin=stdio-zip&role=viewer",examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"stdio-zip-iso21320",pluginId:"stdio-binary",cratePath:"🌎️hub/🧩️compositions/🗄️stdio/🧩️extensions/🔢️binary/🧩️component/📦️packages/🦀️rust",app:"s.stdio.zip@2.0/iso21320#editor",aliases:["stdio iso zip"],ports:{react:6299,wgpu:6399},viewerPath:"/?plugin=stdio-zip-iso21320&role=viewer",examples:["material-balls","pipeline","envelope","metabolism","bachelor-thesis","clip","demo","tone","architectural","building","dancing","lights-cameras","note","sheet","drawing","crate","deck","graph","wires","sketch","swatch","memo","no-doctype","walk","furnished-room","figure-skin","cube","solid","furniture","examples-2","morph-weight"],engines:[],assets:[]},{variant:"trinity-jack",pluginId:"trinity",cratePath:"🌎️hub/🧩️compositions/🔱️trinity/🧩️component/📦️packages/🦀️rust",app:"s.trinity.jack@1/*#editor",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:["trinity jack"],ports:{react:6054,wgpu:6154},examples:["prune-stubs","grow-chain","demo","demo-session","blank","oscillating","cap-open-ports"],engines:[],assets:[]},{variant:"trinity-rewriting",pluginId:"trinity",cratePath:"🌎️hub/🧩️compositions/🔱️trinity/🧩️component/📦️packages/🦀️rust",app:"s.trinity.rewriting@1/*#editor",devContribution:"✏️s/🧑‍💻dev/🎭️variants/♻️rewriting/🧬️schema/🔣️.json",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:["trinity rewriting"],ports:{react:6056,wgpu:6156},examples:["prune-stubs","grow-chain","demo","demo-session","blank","oscillating","cap-open-ports"],engines:[],assets:[]},{variant:"vcs",pluginId:"vcs",cratePath:"🌎️hub/🧩️compositions/🌿️vcs/🧩️component/📦️packages/🦀️rust",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:[],ports:{react:6075,wgpu:6175},examples:["demo","demo-session"],engines:[],assets:[]},{variant:"vdi3805",pluginId:"norm",cratePath:"🌎️hub/🧩️compositions/📕️norm/🧩️component/📦️packages/🦀️rust",app:"s.norm.vdi3805@1/*#editor",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:[],ports:{react:6105,wgpu:6205},viewerPath:"/?plugin=vdi3805&role=viewer",examples:["multi-fail-noncompliant","noncompliant-office","overloaded-footbridge","seismic-multipart-fail","seismic-rc-frame-fail","compliant-detached","heb240-compliant","cooled-office","blatt-16-fail","blatt-19-fail","blatt-3-fail","blatt-4-fail","blatt-5-fail","blatt-53-fail","blatt-6-fail","blatt-60-fail","blatt-7-fail","blatt-8-fail","failing","failing-blatt-4-to-19","failing-under-reinforced","multi-fail-masonry","multi-fail-timber","noncompliant-detached","composite-bridge-girder","glulam-footbridge","nonconforming","demo","demo-session","failing-thin-insulation","compliant","noncompliant-multi-fail","aluminium-roof-purlin","glulam-floor-beam","residential-method3","accidental-seismic-compliant","accidental-seismic-failing","compliant-office","compliant-office-frame","compliant-two-zone","composite-floor-beam","composite-floor-beam-failing","de-office-compliant","fatigue-compliant","fatigue-failing","high-consequence-office","road-bridge-compliant","road-bridge-failing","seismic-multipart","seismic-rc-frame","failing-prestressed-beam","blatt-16","blatt-19","blatt-22","blatt-3","blatt-3-to-8","blatt-4","blatt-5","blatt-53","blatt-6","blatt-60","blatt-7","blatt-8","ifc-box","high-strength-connection","noncompliant","broken","liquid-retaining-fem-anchor","subjects","loadbearing-wall","compliant-prestressed-beam"],engines:[],assets:[]},{variant:"verfolgen",pluginId:"gis",cratePath:"🌎️hub/🧩️compositions/🌍️gis/🧩️component/📦️packages/🦀️rust",app:"s.gis.gismap@1/*#editor",brand:"entwerfen-mit-bestand-verfolgen",devContribution:"♻️mit-bestand/🧺️demonstrator/🐚️shell/🧬️schema/🔣️.json",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:["entwerfen-mit-bestand-verfolgen"],ports:{react:6032,wgpu:6132},viewerPath:"/?plugin=verfolgen&role=viewer",examples:["demo"],engines:["./🧰️framework/🔨️modules/🗺️surface/📦️packages/🦀️rust"],assets:[{kind:"tile-proxy",route:"/osm",upstream:"https://tile.openstreetmap.org/{z}/{x}/{y}.png",cache:".🧬semio/🗺️map/osm-tiles",userAgent:"ComposeGisMapPlay/0.1 (+https://github.com/usalu/semio; dev playground)",maxZoom:19,staticDelivery:"direct"},{kind:"tile-proxy",route:"/vt",upstream:"https://tiles.openfreemap.org/planet",cache:".🧬semio/🗺️map/openfreemap-vt",userAgent:"ComposeGisMapPlay/0.1 (+https://github.com/usalu/semio; dev playground)",maxZoom:14,staticDelivery:"direct"}]},{variant:"wfc2d",pluginId:"wfc",cratePath:"🌎️hub/🧩️compositions/🀄️wfc/🧩️component/📦️packages/🦀️rust",app:"s.wfc.wfc2d@1/*#editor",devContribution:"✏️s/🧑‍💻dev/🎭️variants/🀄️wfc/🧬️schema/🔣️.json",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:["wfc 2d"],ports:{react:6043,wgpu:6143},examples:["flowers-24","terrain","hex-ring","terrain-ring","tower-stack","rooms-16","two-room-corridor","pipes","blocks","wall-roof-facade-strip","pipes-3d"],engines:[],assets:[]},{variant:"wfc3d",pluginId:"wfc",cratePath:"🌎️hub/🧩️compositions/🀄️wfc/🧩️component/📦️packages/🦀️rust",app:"s.wfc.wfc3d@1/*#editor",devContribution:"✏️s/🧑‍💻dev/🎭️variants/🀄️wfc/🧬️schema/🔣️.json",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:["wfc 3d"],ports:{react:6045,wgpu:6145},examples:["flowers-24","terrain","hex-ring","terrain-ring","tower-stack","rooms-16","two-room-corridor","pipes","blocks","wall-roof-facade-strip","pipes-3d"],engines:[],assets:[]},{variant:"writer",pluginId:"writer",cratePath:"🌎️hub/🧩️compositions/✒️writer/🧩️component/📦️packages/🦀️rust",compositionConfigPath:"✏️s/🧑‍💻dev/🧩️catalog/🧊️wgpu/🟦️.ts",aliases:[],ports:{react:6062,wgpu:6162},examples:["demo","demo-session"],engines:[],assets:[]}];function Y(e,i,o){const t=[...x,...F],a=new Set(t.map(s=>s.pluginId)),n=v({version:1,targets:t.map(s=>({pluginId:s.pluginId,wasmOut:s.wasmOut,role:s.role,capabilities:s.capabilities,..."tags"in s?{tags:s.tags}:{},...s.role==="extension"?{extends:s.extends}:{},contributes:s.contributes,consumes:s.consumes,dependsOn:s.dependsOn,activationEvents:s.activationEvents,moduleUrl:new URL(s.role==="extension"?Q(s.pluginId):$(s.pluginId),e).href})),hosts:V.filter(s=>a.has(s.pluginId)).map(s=>({pluginId:s.pluginId,landingAppId:s.landingAppId,hostAppId:s.hostAppId})),playgrounds:X.filter(s=>a.has(s.pluginId)).map(s=>({variant:s.variant,pluginId:s.pluginId,..."guests"in s?{guests:s.guests}:{},aliases:s.aliases,...s.app===void 0?{}:{app:s.app}}))},i);return{rows:n,catalog:k(n)}}const Z="role",H="example",l=8192;function K(e){return e.querySelector('meta[name="semio-default-example"]')?.getAttribute("content")||void 0}function W(e,i){if(e.length>l)throw new Error(`boot-query-overflow: search exceeds ${l} code units`);const o=new URLSearchParams(e).get(Z);return o==="viewer"?"viewer":o==="editor"?"editor":i}function J(e,i){if(e.length>l)throw new Error(`boot-query-overflow: search exceeds ${l} code units`);const o=new URLSearchParams(e).get(H);return o===null||o===""?i:o}async function ee(e){const i=v(e.catalogRows,e.admission),o=k(i),r=typeof document>"u"?void 0:_(document),t=E({built:e.variant,playgrounds:o.playgrounds,search:typeof window>"u"?"":window.location.search,site:r}),a=O(o,t);if(t&&a.plugins.length===0)throw new Error(`plugin-catalog-invalid: selected variant ${t} is absent`);const n=a.variant,s=t===e.variant&&void 0||a.defaultAppId,d=void 0,u=typeof window>"u"?d:W(window.location.search,d),p=(e.brands,void 0),P={exampleId:void 0,locale:void 0,terminology:void 0,themeId:void 0,appearance:void 0},C={exampleId:typeof window>"u"?void 0:J(window.location.search,M(r)||K(document)||void 0||void 0),documentExampleId:A(r)};if(typeof document<"u"&&document.getElementById("root")!=null){const{bootActiveRendererV1:N}=await L(async()=>{const{bootActiveRendererV1:j}=await import("./chunk-C6ogSdgq.js");return{bootActiveRendererV1:j}},__vite__mapDeps([0,1,2]));return N({options:e,rows:i,plugin:n,plugins:a.plugins,appId:s,appRole:u,locks:P,defaults:C,brand:p,siteNavigation:r&&T(r)})}return{dispose(){}}}const se="[data-semio-os-ready]",te=9e4,ie="data-semio-os-error",ae="data-semio-os-error-detail",oe="boot.timeout";function ne(e){return/(?<![\w./-])[a-z]+(?:-[a-z]+)*\.[a-z]+(?:-[a-z]+)+(?![\w./-])/u.exec(e)?.[0]??"boot.failed"}function re(e,i=se,o=te){return new Promise((r,t)=>{const a=()=>{if(e.hasAttribute(ie))n(ne(e.getAttribute(ae)??""));else if(e.querySelector(i)!==null)n();else return!1;return!0},n=p=>{d.disconnect(),clearTimeout(u),p===void 0?r("usable"):t(Object.assign(new Error(p),{code:p}))},s=e.ownerDocument.defaultView?.MutationObserver??MutationObserver,d=new s(a),u=setTimeout(()=>n(oe),o);a()||d.observe(e,{subtree:!0,childList:!0,attributes:!0})})}const ce="forms",I=new AbortController;window.addEventListener("pagehide",()=>I.abort(),{once:!0});const b={maxBytes:2097152,maxRows:512,maxEdges:4096,maxWork:65536,deadlineMs:performance.now()+3e4,now:()=>performance.now(),cancelled:()=>I.signal.aborted,progress:e=>window.dispatchEvent(new CustomEvent("semio:catalog-progress",{detail:e}))},y=ee({formatCatalog:G,variant:ce,admission:b,catalogRows:Y(window.location.href,b).rows,brands:[]});y.then(e=>{window.addEventListener("pagehide",()=>e.dispose(),{once:!0})},()=>{});await Promise.all([y,re(document.documentElement)]);
