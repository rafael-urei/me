<script lang="ts">
    import { onMount } from "svelte";
    import { prefersReducedMotion } from "svelte/motion";
    import { T, useTask, useThrelte } from "@threlte/core";
    import { GLTF } from "@threlte/extras";
    import {
        Box3,
        Group,
        MathUtils,
        Mesh,
        MeshStandardMaterial,
        PMREMGenerator,
        Vector3,
        type Material,
        type Object3D,
    } from "three";
    import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

    const CAMERA_Z = 14;
    const CAMERA_FOV = 45;

    type LogoConfig = {
        name: string;
        url: string;
        scale: number;
        nx: number;
        ny: number;
        z: number;
        baseRot: [number, number, number];
        floatSpeed: number;
        floatPhase: number;
    };

    const logos: LogoConfig[] = [
        {
            name: "HTML",
            url: "/models/html_logo__3d_model.glb",
            scale: 18,
            nx: -0.68,
            ny: 0.54,
            z: -0.6,
            baseRot: [0.08, 0.22, -0.06],
            floatSpeed: 1.1,
            floatPhase: 0,
        },
        {
            name: "CSS",
            url: "/models/modern_3d_css_logo.glb",
            scale: 17,
            nx: -0.62,
            ny: -0.5,
            z: 0.7,
            baseRot: [-0.06, 0.18, 0.05],
            floatSpeed: 0.95,
            floatPhase: 1.4,
        },
        {
            name: "React",
            url: "/models/react_logo.glb",
            scale: 0.42,
            nx: 0.06,
            ny: 0.6,
            z: -1.4,
            baseRot: [0.05, -0.1, 0.08],
            floatSpeed: 1.2,
            floatPhase: 2.7,
        },
        {
            name: "Tailwind",
            url: "/models/tailwind_css_logo__3d_model.glb",
            scale: 19,
            nx: 0.68,
            ny: 0.34,
            z: 0.5,
            baseRot: [0.06, -0.22, -0.05],
            floatSpeed: 1.05,
            floatPhase: 4.1,
        },
        {
            name: "TypeScript",
            url: "/models/typescript_logo__3d_model.glb",
            scale: 17,
            nx: 0.58,
            ny: -0.52,
            z: -0.4,
            baseRot: [-0.05, -0.18, 0.06],
            floatSpeed: 0.9,
            floatPhase: 5.3,
        },
    ];

    const { renderer, scene, size } = useThrelte();

    let groups = $state<Array<Group | undefined>>([]);
    const initialized: boolean[] = [];

    let pointerX = 0;
    let pointerY = 0;
    let elapsed = 0;

    const aspect = $derived(
        $size.height > 0 ? $size.width / $size.height : 16 / 9,
    );
    const responsiveScale = $derived(
        Math.min(1, Math.max(0.62, aspect * 0.85)),
    );

    const positions = $derived(
        logos.map((logo): [number, number, number] => {
            const distance = CAMERA_Z - logo.z;
            const halfH =
                Math.tan(MathUtils.degToRad(CAMERA_FOV / 2)) * distance;
            const halfW = halfH * aspect;
            return [logo.nx * halfW, logo.ny * halfH, logo.z];
        }),
    );

    function tuneMaterial(material: Material) {
        if (material instanceof MeshStandardMaterial) {
            material.metalness = Math.min(material.metalness, 0.25);
            material.needsUpdate = true;
        }
    }

    function prepareModel(modelScene: Object3D) {
        if (modelScene.userData.__prepared) return;

        const box = new Box3().setFromObject(modelScene);
        const center = new Vector3();
        box.getCenter(center);
        modelScene.position.sub(center);

        modelScene.traverse((child) => {
            if (!(child instanceof Mesh)) return;
            if (Array.isArray(child.material)) {
                child.material.forEach(tuneMaterial);
            } else if (child.material) {
                tuneMaterial(child.material);
            }
        });

        modelScene.userData.__prepared = true;
    }

    onMount(() => {
        const pmremGenerator = new PMREMGenerator(renderer);
        const roomEnvironment = new RoomEnvironment();
        const envRenderTarget = pmremGenerator.fromScene(roomEnvironment, 0.04);

        scene.environment = envRenderTarget.texture;
        scene.environmentIntensity = 0.35;

        const handlePointerMove = (event: PointerEvent) => {
            if (window.innerWidth === 0 || window.innerHeight === 0) return;
            pointerX = (event.clientX / window.innerWidth) * 2 - 1;
            pointerY = -(event.clientY / window.innerHeight) * 2 + 1;
        };

        const handlePointerLeave = () => {
            pointerX = 0;
            pointerY = 0;
        };

        window.addEventListener("pointermove", handlePointerMove, {
            passive: true,
        });
        document.documentElement.addEventListener(
            "pointerleave",
            handlePointerLeave,
        );

        return () => {
            window.removeEventListener("pointermove", handlePointerMove);
            document.documentElement.removeEventListener(
                "pointerleave",
                handlePointerLeave,
            );
            scene.environment = null;
            envRenderTarget.dispose();
            roomEnvironment.dispose();
            pmremGenerator.dispose();
        };
    });

    useTask((delta) => {
        const dt = Math.min(delta, 0.1);
        elapsed += dt;
        const damp = 1 - Math.exp(-6.5 * dt);
        const reduced = prefersReducedMotion.current;

        for (let i = 0; i < logos.length; i++) {
            const group = groups[i];
            if (!group) continue;

            const logo = logos[i];
            const pos = positions[i];

            if (!initialized[i]) {
                group.position.set(pos[0], pos[1], pos[2]);
                group.rotation.set(
                    logo.baseRot[0],
                    logo.baseRot[1],
                    logo.baseRot[2],
                );
                initialized[i] = true;
            }

            const dx = pointerX - logo.nx;
            const dy = pointerY - logo.ny;
            const maxTilt = reduced ? 0.18 : 0.55;

            const targetRotY =
                logo.baseRot[1] + MathUtils.clamp(dx * 0.48, -maxTilt, maxTilt);
            const targetRotX =
                logo.baseRot[0] +
                MathUtils.clamp(-dy * 0.42, -maxTilt, maxTilt);

            if (reduced) {
                group.rotation.set(targetRotX, targetRotY, logo.baseRot[2]);
                group.position.set(pos[0], pos[1], pos[2]);
                continue;
            }

            const floatY =
                Math.sin(elapsed * logo.floatSpeed + logo.floatPhase) * 0.18;
            const swayZ = Math.sin(elapsed * 0.6 + logo.floatPhase) * 0.04;
            const parallaxX = pointerX * (0.25 + (logo.z + 1.5) * 0.12);
            const parallaxY = pointerY * (0.2 + (logo.z + 1.5) * 0.1);

            group.rotation.x += (targetRotX - group.rotation.x) * damp;
            group.rotation.y += (targetRotY - group.rotation.y) * damp;
            group.rotation.z +=
                (logo.baseRot[2] + swayZ - group.rotation.z) * damp;

            group.position.x += (pos[0] + parallaxX - group.position.x) * damp;
            group.position.y +=
                (pos[1] + floatY + parallaxY - group.position.y) * damp;
            group.position.z = pos[2];
        }
    });
</script>

<T.PerspectiveCamera makeDefault position={[0, 0, CAMERA_Z]} fov={CAMERA_FOV} />

<T.AmbientLight intensity={0.65} />
<T.HemisphereLight args={[0xffffff, 0xcbd5e1, 0.75]} />
<T.DirectionalLight position={[6, 8, 10]} intensity={1.8} color="#ffffff" />
<T.DirectionalLight position={[-8, -2, 8]} intensity={0.8} color="#e0f2fe" />
<T.DirectionalLight position={[0, 6, -8]} intensity={0.9} color="#fef3c7" />

{#each logos as logo, i (logo.url)}
    <T.Group bind:ref={groups[i]}>
        <T.Group scale={logo.scale * responsiveScale}>
            <GLTF url={logo.url} onload={(gltf) => prepareModel(gltf.scene)} />
        </T.Group>
    </T.Group>
{/each}
