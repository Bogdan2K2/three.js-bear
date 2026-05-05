(function () {
  function SimpleOBJLoader() {}

  SimpleOBJLoader.prototype.parse = function (text, materialMap) {
    var vertices = [null];
    var group = new THREE.Group();
    var buckets = [];
    var currentObjectName = "Object";
    var currentMaterialName = "default";

    function getBucket(name, materialName) {
      var bucket = {
        name: name || "Object",
        materialName: materialName || "default",
        positions: []
      };
      buckets.push(bucket);
      return bucket;
    }

    var currentBucket = getBucket(currentObjectName, currentMaterialName);

    function parseVertexReference(token) {
      var index = parseInt(token.split("/")[0], 10);
      if (index < 0) {
        index = vertices.length + index;
      }
      return vertices[index];
    }

    function pushTriangle(a, b, c) {
      var triangle = [a, b, c];
      for (var i = 0; i < triangle.length; i++) {
        var vertex = parseVertexReference(triangle[i]);
        if (vertex) {
          currentBucket.positions.push(vertex[0], vertex[1], vertex[2]);
        }
      }
    }

    function pushFace(parts) {
      for (var i = 2; i < parts.length - 1; i++) {
        pushTriangle(parts[1], parts[i], parts[i + 1]);
      }
    }

    var lines = text.split(/\r?\n/);
    for (var lineIndex = 0; lineIndex < lines.length; lineIndex++) {
      var line = lines[lineIndex].trim();
      if (!line || line.charAt(0) === "#") {
        continue;
      }

      var parts = line.split(/\s+/);
      if (parts[0] === "v") {
        vertices.push([
          parseFloat(parts[1]),
          parseFloat(parts[2]),
          parseFloat(parts[3])
        ]);
      } else if (parts[0] === "o" || parts[0] === "g") {
        currentObjectName = parts.slice(1).join(" ") || "Object";
        currentBucket = getBucket(currentObjectName, currentMaterialName);
      } else if (parts[0] === "usemtl") {
        currentMaterialName = parts.slice(1).join(" ") || "default";
        currentBucket = getBucket(currentObjectName, currentMaterialName);
      } else if (parts[0] === "f" && parts.length >= 4) {
        pushFace(parts);
      }
    }

    for (var bucketIndex = 0; bucketIndex < buckets.length; bucketIndex++) {
      var bucket = buckets[bucketIndex];
      if (bucket.positions.length === 0) {
        continue;
      }

      var geometry = new THREE.BufferGeometry();
      geometry.addAttribute("position", new THREE.Float32BufferAttribute(bucket.positions, 3));
      geometry.computeVertexNormals();
      geometry.computeBoundingSphere();

      var material = materialMap && (materialMap[bucket.materialName] || materialMap.default);
      if (!material) {
        material = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8, metalness: 0.05 });
      }

      var mesh = new THREE.Mesh(geometry, material);
      mesh.name = bucket.name + " " + bucket.materialName;
      group.add(mesh);
    }

    return group;
  };

  THREE.SimpleOBJLoader = SimpleOBJLoader;
}());
