// 设置Cesium Ion访问令牌
Cesium.Ion.defaultAccessToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiIzOTBjMzUwMC0zMmViLTQ5M2QtOTU3NC1iOTlhMTRiODBkYjciLCJpZCI6MzM3ODA3LCJpYXQiOjE3NjI4NDg3MTB9.BmEbuYwANmMoJApK3_m3yWe_rrZ_4R98CoB54Oqf6AE';

// 初始化Viewer
async function initViewer() {
    const viewer = new Cesium.Viewer('cesiumContainer', {
        terrainProvider: await Cesium.createWorldTerrainAsync(),
        animation: false,
        timeline: false,
        baseLayerPicker: true,
        sceneModePicker: true,
        homeButton: true,
        geocoder: true,
        navigationHelpButton: true,
        fullscreenButton: true
    });

    // 设置初始视角为中国区域
    viewer.camera.setView({
        destination: Cesium.Cartesian3.fromDegrees(116.391, 39.907, 15000.0),
        orientation: {
            heading: 0.0,
            pitch: -0.5,
            roll: 0.0
        }
    });

    // 监听实体数量变化
    viewer.entities.collectionChanged.addEventListener(() => {
        document.getElementById('entityCount').textContent = viewer.entities.values.length;
    });

    // 监听相机变化
    viewer.camera.changed.addEventListener(() => {
        const position = viewer.camera.position;
        const cartographic = Cesium.Cartographic.fromCartesian(position);
        const lon = Cesium.Math.toDegrees(cartographic.longitude).toFixed(2);
        const lat = Cesium.Math.toDegrees(cartographic.latitude).toFixed(2);
        const height = cartographic.height.toFixed(0);
        document.getElementById('viewInfo').textContent = `经度: ${lon}°, 纬度: ${lat}°, 高度: ${height}m`;
    });

    return viewer;
}

// 实体封装类
class CesiumEntities {
    // 创建点实体
    static addPoint(viewer, name, lon, lat, height = 0, pixelSize = 10, r = 255, g = 0, b = 0, alpha = 255) {
        const entity = viewer.entities.add({
            name: name,
            position: Cesium.Cartesian3.fromDegrees(lon, lat, height),
            point: {
                pixelSize: pixelSize,
                color: Cesium.Color.fromBytes(r, g, b, alpha),
                outlineColor: Cesium.Color.BLACK,
                outlineWidth: 1
            },
            label: {
                text: name,
                font: '14px sans-serif',
                style: Cesium.LabelStyle.FILL_AND_OUTLINE,
                outlineWidth: 2,
                verticalOrigin: Cesium.VerticalOrigin.TOP,
                pixelOffset: new Cesium.Cartesian2(0, -15)
            }
        });

        showEntityInfo(entity);
        return entity;
    }

    // 创建线实体
    static addPolyline(viewer, name, points, width = 4, r = 0, g = 255, b = 0) {
        const entity = viewer.entities.add({
            name: name,
            polyline: {
                positions: Cesium.Cartesian3.fromDegreesArrayHeights(points),
                width: width,
                material: Cesium.Color.fromBytes(r, g, b, 255)
            }
        });

        showEntityInfo(entity);
        return entity;
    }

    // 创建面实体
    static addPolygon(viewer, name, positions, r = 0, g = 0, b = 255, alpha = 150) {
        const entity = viewer.entities.add({
            name: name,
            polygon: {
                hierarchy: Cesium.Cartesian3.fromDegreesArrayHeights(positions),
                material: Cesium.Color.fromBytes(r, g, b, alpha)
            }
        });

        showEntityInfo(entity);
        return entity;
    }

    // 创建圆柱体实体
    static addCylinder(viewer, name, lon, lat, height = 0, length = 200, topR = 30, bottomR = 30, r = 200, g = 100, b = 0) {
        const entity = viewer.entities.add({
            name: name,
            position: Cesium.Cartesian3.fromDegrees(lon, lat, height),
            cylinder: {
                length: length,
                topRadius: topR,
                bottomRadius: bottomR,
                material: Cesium.Color.fromBytes(r, g, b, 200)
            }
        });

        showEntityInfo(entity);
        return entity;
    }

    // 创建椭圆实体
    static addEllipse(viewer, name, lon, lat, height = 0, a = 400, b = 200, r = 0, g = 200, b1 = 200) {
        const entity = viewer.entities.add({
            name: name,
            position: Cesium.Cartesian3.fromDegrees(lon, lat, height),
            ellipse: {
                semiMajorAxis: a,
                semiMinorAxis: b,
                material: Cesium.Color.fromBytes(r, g, b1, 180)
            }
        });

        showEntityInfo(entity);
        return entity;
    }

    // 创建椭球实体
    static addEllipsoid(viewer, name, lon, lat, height = 0, radii = {x: 300, y: 200, z: 200}, r = 120, g = 120, b = 255) {
        const entity = viewer.entities.add({
            name: name,
            position: Cesium.Cartesian3.fromDegrees(lon, lat, height),
            ellipsoid: {
                radii: new Cesium.Cartesian3(radii.x, radii.y, radii.z),
                material: Cesium.Color.fromBytes(r, g, b, 180)
            }
        });

        showEntityInfo(entity);
        return entity;
    }

    // 创建长方体实体
    static addBox(viewer, name, lon, lat, height = 0, size = {x: 100, y: 80, z: 50}, r = 100, g = 100, b = 100) {
        const entity = viewer.entities.add({
            name: name,
            position: Cesium.Cartesian3.fromDegrees(lon, lat, height),
            box: {
                dimensions: new Cesium.Cartesian3(size.x, size.y, size.z),
                material: Cesium.Color.fromBytes(r, g, b, 255)
            }
        });

        showEntityInfo(entity);
        return entity;
    }

    // 创建墙实体
    static addWall(viewer, name, points, r = 200, g = 50, b = 50) {
        const entity = viewer.entities.add({
            name: name,
            wall: {
                positions: Cesium.Cartesian3.fromDegreesArrayHeights(points),
                material: Cesium.Color.fromBytes(r, g, b, 180)
            }
        });

        showEntityInfo(entity);
        return entity;
    }

    // 创建矩形实体
    static addRectangle(viewer, name, west, south, east, north, r = 0, g = 150, b = 150) {
        const entity = viewer.entities.add({
            name: name,
            rectangle: {
                coordinates: Cesium.Rectangle.fromDegrees(west, south, east, north),
                material: Cesium.Color.fromBytes(r, g, b, 120)
            }
        });

        showEntityInfo(entity);
        return entity;
    }

    // 创建线体实体
    static addPolylineVolume(viewer, name, positions, shape, r = 80, g = 80, b = 200) {
        const pos = Cesium.Cartesian3.fromDegreesArrayHeights(positions);
        const shapeC2 = shape.map(p => new Cesium.Cartesian2(p.x, p.y));
        const entity = viewer.entities.add({
            name: name,
            polylineVolume: {
                positions: pos,
                shape: shapeC2,
                material: Cesium.Color.fromBytes(r, g, b, 200)
            }
        });

        showEntityInfo(entity);
        return entity;
    }

    // 创建三维模型实体
    static addModel(viewer, name, lon, lat, height, uri, scale = 10) {
        const entity = viewer.entities.add({
            name: name,
            position: Cesium.Cartesian3.fromDegrees(lon, lat, height),
            model: { uri: uri, scale: scale }
        });

        showEntityInfo(entity);
        return entity;
    }
}

// 显示实体信息
function showEntityInfo(entity) {
    if (viewer && entity) {
        viewer.selectedEntity = entity;

        // 显示实体信息
        const infoDiv = document.getElementById('entityInfo');
        infoDiv.innerHTML = `<strong>${entity.name}</strong><br>已添加到场景中`;
        infoDiv.style.display = 'block';

        // 3秒后隐藏信息
        setTimeout(() => {
            infoDiv.style.display = 'none';
        }, 3000);
    }
}

// 初始化Viewer
const viewer = await initViewer();

// =========== 绑定按钮事件 ===========
document.getElementById('btn1').onclick = () =>
    CesiumEntities.addPoint(viewer, '点实体', 116.391, 39.9075, 50);

document.getElementById('btn2').onclick = () =>
    CesiumEntities.addPolyline(viewer, '线实体', [
        116.39, 39.905, 0,
        116.397, 39.907, 0
    ]);

document.getElementById('btn3').onclick = () =>
    CesiumEntities.addPolygon(viewer, '面实体', [
        116.392, 39.907, 0,
        116.393, 39.909, 0,
        116.395, 39.907, 0
    ]);

document.getElementById('btn4').onclick = () =>
    CesiumEntities.addCylinder(viewer, '圆柱体', 116.396, 39.907);

document.getElementById('btn5').onclick = () =>
    CesiumEntities.addEllipse(viewer, '椭圆实体', 116.389, 39.906);

document.getElementById('btn6').onclick = () =>
    CesiumEntities.addEllipsoid(viewer, '椭球实体', 116.389, 39.91);

document.getElementById('btn7').onclick = () =>
    CesiumEntities.addBox(viewer, '长方体', 116.3915, 39.909);

document.getElementById('btn8').onclick = () =>
    CesiumEntities.addWall(viewer, '墙实体', [
        116.394, 39.905, 0,
        116.394, 39.908, 50,
        116.397, 39.908, 50,
        116.397, 39.905, 0
    ]);

document.getElementById('btn9').onclick = () =>
    CesiumEntities.addRectangle(viewer, '矩形实体', 116.388, 39.904, 116.399, 39.912);

document.getElementById('btn10').onclick = () =>
    CesiumEntities.addPolylineVolume(viewer, '线体实体',
        [116.387, 39.905, 0, 116.397, 39.907, 0],
        [{x: -10, y: -5}, {x: 10, y: -5}, {x: 10, y: 5}, {x: -10, y: 5}]
    );

document.getElementById('btn11').onclick = () =>
    CesiumEntities.addModel(viewer, '三维模型', 116.395, 39.9065, 0,
        'https://cesium.com/downloads/cesiumjs/releases/1.113/Apps/SampleData/models/CesiumBalloon/CesiumBalloon.glb', 10);

document.getElementById('clearBtn').onclick = () => {
    viewer.entities.removeAll();
    document.getElementById('entityInfo').style.display = 'none';
};