import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';
import { Gender, SimActivityId } from '../../types/mpi';
import {
  buildIntroCourtyard,
  buildSceneForActivity,
  SceneRefs,
} from './sceneBuilders';

interface ThreeViewportProps {
  mode: 'intro' | 'simulation';
  activity?: SimActivityId;
  step?: number;
  gender?: Gender;
  cameraPreset?: 'overview' | 'closeup' | 'side' | 'top';
  heightClass?: string;
}

const CAMERA_TARGETS: Record<
  'overview' | 'closeup' | 'side' | 'top',
  { pos: [number, number, number]; target: [number, number, number] }
> = {
  overview: { pos: [4.8, 3.8, 6.2], target: [0, 0.85, 0] },
  closeup: { pos: [2.2, 2.5, 4.2], target: [-0.2, 0.9, 0] },
  side: { pos: [6.4, 2.3, 1.8], target: [0, 0.85, 0] },
  top: { pos: [0.1, 6.8, 2.8], target: [0, 0.6, 0] },
};

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function ThreeViewport({
  mode,
  activity = 'pengenalan',
  step = 1,
  gender = 'laki',
  cameraPreset = 'overview',
  heightClass = 'h-[360px] sm:h-[440px] lg:h-[480px]',
}: ThreeViewportProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [contextLost, setContextLost] = useState(false);
  const [dockOpen, setDockOpen] = useState(true);
  const [activePreset, setActivePreset] = useState<'overview' | 'closeup' | 'side' | 'top'>(cameraPreset);

  // Refs holding mutable animation/scene state without re-creating WebGL context
  const sceneRefsRef = useRef<SceneRefs | null>(null);
  const sceneObjRef = useRef<THREE.Scene | null>(null);
  const maxAnisoRef = useRef<number>(4);
  const desiredCamPosRef = useRef(new THREE.Vector3(...CAMERA_TARGETS.overview.pos));
  const desiredCamTargetRef = useRef(new THREE.Vector3(...CAMERA_TARGETS.overview.target));
  const isTransitioningCamRef = useRef(false);

  const stateRef = useRef({ mode, activity, step, gender });
  stateRef.current = { mode, activity, step, gender };

  // Sync external cameraPreset prop
  useEffect(() => {
    setActivePreset(cameraPreset);
    const cfg = CAMERA_TARGETS[cameraPreset];
    desiredCamPosRef.current.set(...cfg.pos);
    desiredCamTargetRef.current.set(...cfg.target);
    isTransitioningCamRef.current = true;
  }, [cameraPreset]);

  const applyCameraPreset = (preset: 'overview' | 'closeup' | 'side' | 'top') => {
    setActivePreset(preset);
    const cfg = CAMERA_TARGETS[preset];
    desiredCamPosRef.current.set(...cfg.pos);
    desiredCamTargetRef.current.set(...cfg.target);
    isTransitioningCamRef.current = true;
  };

  // Mount Three.js WebGLRenderer once
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const width = Math.max(300, container.clientWidth);
    const height = Math.max(240, container.clientHeight);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    maxAnisoRef.current = isSoftwareGl ? 1 : Math.min(8, renderer.capabilities.getMaxAnisotropy());

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const handleLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const handleRestored = () => {
      setContextLost(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleRestored);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xeef6f9);
    scene.fog = new THREE.Fog(0xeef6f9, 14, 34);
    sceneObjRef.current = scene;

    // Mandatory studio environment map via RoomEnvironment
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    // Warm/Cool 3-point balanced lighting rig
    const hemiLight = new THREE.HemisphereLight(0xe0f2fe, 0xd9f99d, 0.72);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfffbeb, 1.35);
    keyLight.position.set(5.5, 8.5, 6);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 25;
    keyLight.shadow.camera.left = -6;
    keyLight.shadow.camera.right = 6;
    keyLight.shadow.camera.top = 6;
    keyLight.shadow.camera.bottom = -6;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xbae6fd, 0.55);
    rimLight.position.set(-5, 4, -6);
    scene.add(rimLight);

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 80);
    camera.position.set(...CAMERA_TARGETS.overview.pos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minDistance = 2.8;
    controls.maxDistance = 13;
    controls.maxPolarAngle = Math.PI / 2 - 0.05;
    controls.target.set(...CAMERA_TARGETS.overview.target);
    controls.update();

    const cancelTransition = () => {
      isTransitioningCamRef.current = false;
    };
    controls.addEventListener('start', cancelTransition);

    // Build initial 3D scene
    const initialBuilt =
      stateRef.current.mode === 'intro'
        ? buildIntroCourtyard(maxAnisoRef.current)
        : buildSceneForActivity(
            stateRef.current.activity,
            maxAnisoRef.current,
            stateRef.current.gender
          );
    scene.add(initialBuilt.root);
    sceneRefsRef.current = initialBuilt;

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    const handleResize = () => {
      if (!container) return;
      const w = Math.max(300, container.clientWidth);
      const h = Math.max(240, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const tick = () => {
      if (disposed) return;
      const dt = Math.min(0.05, clock.getDelta());
      const elapsed = clock.getElapsedTime();
      const refs = sceneRefsRef.current;

      // Smooth camera preset damping
      if (isTransitioningCamRef.current) {
        camera.position.x = THREE.MathUtils.damp(
          camera.position.x,
          desiredCamPosRef.current.x,
          6,
          dt
        );
        camera.position.y = THREE.MathUtils.damp(
          camera.position.y,
          desiredCamPosRef.current.y,
          6,
          dt
        );
        camera.position.z = THREE.MathUtils.damp(
          camera.position.z,
          desiredCamPosRef.current.z,
          6,
          dt
        );
        controls.target.x = THREE.MathUtils.damp(
          controls.target.x,
          desiredCamTargetRef.current.x,
          6,
          dt
        );
        controls.target.y = THREE.MathUtils.damp(
          controls.target.y,
          desiredCamTargetRef.current.y,
          6,
          dt
        );
        controls.target.z = THREE.MathUtils.damp(
          controls.target.z,
          desiredCamTargetRef.current.z,
          6,
          dt
        );
        if (camera.position.distanceTo(desiredCamPosRef.current) < 0.04) {
          isTransitioningCamRef.current = false;
        }
      }

      if (refs) {
        // Gentle idle bobbing for 3D guide character
        if (refs.guideGroup) {
          refs.guideGroup.position.y = Math.sin(elapsed * 2.1) * 0.03;
        }

        // Animated water droplets in Memandikan
        if (refs.waterDrops && refs.waterActive) {
          refs.waterDrops.forEach((drop, idx) => {
            drop.visible = true;
            drop.position.y -= dt * (1.2 + (idx % 3) * 0.2);
            if (drop.position.y < 1.05) {
              drop.position.y = 1.95;
            }
          });
        } else if (refs.waterDrops) {
          refs.waterDrops.forEach((drop) => {
            drop.visible = false;
          });
        }

        // Dynamic Imam position & posture in Menyolatkan
        if (refs.prayerParts) {
          const { imamGroup, imamLeftArm, imamRightArm, targetImamX, takbirRaised } =
            refs.prayerParts;
          imamGroup.position.x = THREE.MathUtils.damp(
            imamGroup.position.x,
            targetImamX,
            6,
            dt
          );
          const targetRotX = takbirRaised ? -2.35 : -0.65;
          imamLeftArm.rotation.x = THREE.MathUtils.damp(imamLeftArm.rotation.x, targetRotX, 7, dt);
          imamRightArm.rotation.x = THREE.MathUtils.damp(imamRightArm.rotation.x, targetRotX, 7, dt);
        }

        // Dynamic burial lowering & tilt in Menguburkan
        if (refs.burialParts) {
          const { step: currentStep } = stateRef.current;
          const { shroudedBody, planksGroup, soilMound, knotsGroup } = refs.burialParts;
          const targetY = currentStep >= 2 ? 0.25 : 1.75;
          const targetRotZ = currentStep >= 2 ? 0.55 : 0; // Tilt onto right side facing Kiblat (-X)
          shroudedBody.position.y = THREE.MathUtils.damp(shroudedBody.position.y, targetY, 5, dt);
          shroudedBody.rotation.z = THREE.MathUtils.damp(shroudedBody.rotation.z, targetRotZ, 5, dt);
          knotsGroup.visible = currentStep < 3;
          planksGroup.visible = currentStep >= 3;
          soilMound.visible = currentStep >= 3;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    if (isSoftwareGl) {
      afterDraw(tick);
    } else {
      frameId = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      controls.removeEventListener('start', cancelTransition);
      controls.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', handleLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleRestored);
      envTexture.dispose();
      renderer.dispose();
    };
  }, []);

  // Rebuild 3D scene root when mode, activity, or gender changes
  useEffect(() => {
    const scene = sceneObjRef.current;
    if (!scene) return;

    if (sceneRefsRef.current) {
      scene.remove(sceneRefsRef.current.root);
      sceneRefsRef.current.root.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mesh = obj as THREE.Mesh;
          mesh.geometry.dispose();
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((m) => m.dispose());
          } else {
            mesh.material.dispose();
          }
        }
      });
    }

    const built =
      mode === 'intro'
        ? buildIntroCourtyard(maxAnisoRef.current)
        : buildSceneForActivity(activity, maxAnisoRef.current, gender);
    scene.add(built.root);
    sceneRefsRef.current = built;
  }, [mode, activity, gender]);

  // Apply step-reactive visual state without rebuilding geometry
  useEffect(() => {
    const refs = sceneRefsRef.current;
    if (!refs || mode !== 'simulation') return;

    if (activity === 'memandikan') {
      refs.waterActive = step >= 3;
      if (refs.waterDrops) {
        const dropColor = step === 7 ? 0x10b981 : 0x38bdf8;
        refs.waterDrops.forEach((d) => {
          (d.material as THREE.MeshStandardMaterial).color.setHex(dropColor);
        });
      }
      if (refs.flowArrowGroup) {
        refs.flowArrowGroup.visible = step === 6;
      }
    }

    if (activity === 'mengafani' && refs.shroudParts) {
      const sp = refs.shroudParts;
      sp.ties.forEach((t) => {
        t.visible = step >= 1 && step < 5;
      });
      sp.sheets.forEach((s) => {
        s.visible = step >= 2 && step < 5;
      });
      sp.fragranceParticles.visible = step >= 2 && step < 5;
      sp.femaleGarments.visible = gender === 'perempuan' && step >= 2 && step < 5;
      sp.veiledBody.visible = step >= 3 && step < 5;
      sp.cottonPads.visible = step === 4;
      sp.foldedWrap.visible = step >= 5;
      sp.leftKnots.visible = step === 6;
    }

    if (activity === 'menyolatkan' && refs.prayerParts) {
      refs.prayerParts.targetImamX = gender === 'laki' ? -1.15 : 0;
      refs.prayerParts.takbirRaised = step >= 2 && step <= 4;
    }
  }, [mode, activity, step, gender]);

  if (contextLost) {
    return (
      <div
        className={`w-full ${heightClass} rounded-xl border border-slate-200 bg-slate-100 flex flex-col items-center justify-center p-6 text-center`}
      >
        <p className="text-sm font-semibold text-slate-800">
          Tampilan 3D sedang memulihkan konteks grafis...
        </p>
        <button
          type="button"
          onClick={() => setContextLost(false)}
          className="mt-3 px-4 py-2 bg-emerald-700 text-white text-xs font-medium rounded-lg cursor-pointer"
        >
          Muat Ulang Viewport 3D
        </button>
      </div>
    );
  }

  return (
    <div className={`relative w-full ${heightClass} rounded-xl overflow-hidden border border-slate-200 bg-[#eef6f9]`}>
      {/* Dedicated Isolated WebGL Mount Container */}
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Minimal Top-Left Viewport Label */}
      <div className="absolute top-3 left-3 z-10 pointer-events-none bg-white/95 border border-slate-200 rounded-lg px-3 py-1.5 text-xs font-medium text-slate-700">
        {mode === 'intro'
          ? 'Pemandu 3D · Serambi Pembelajaran PAI'
          : 'Viewport 3D Interaktif · Seret untuk memutar · Gulir untuk zoom'}
      </div>

      {/* Collapsible Bottom Control Dock (No backdrop-filter over WebGL) */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center max-w-[94%]">
        <button
          type="button"
          onClick={() => setDockOpen((v) => !v)}
          className="inline-flex items-center gap-1.5 px-3 py-1 bg-white border border-slate-200 border-b-0 rounded-t-lg text-[11px] font-medium text-slate-700 hover:text-slate-900 cursor-pointer"
        >
          {dockOpen ? (
            <>
              <ChevronDown className="w-3.5 h-3.5" />
              <span>Sembunyikan Kontrol Kamera</span>
            </>
          ) : (
            <>
              <ChevronUp className="w-3.5 h-3.5" />
              <span>Tampilkan Kontrol Kamera</span>
            </>
          )}
        </button>

        {dockOpen && (
          <div className="flex flex-wrap items-center justify-center gap-1.5 bg-white border border-slate-200 rounded-xl px-2.5 py-2 shadow-sm">
            {(
              [
                { id: 'overview', label: 'Utama' },
                { id: 'closeup', label: 'Dekat' },
                { id: 'side', label: 'Samping' },
                { id: 'top', label: 'Atas' },
              ] as const
            ).map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyCameraPreset(preset.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activePreset === preset.id
                    ? 'bg-emerald-700 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {preset.label}
              </button>
            ))}

            <button
              type="button"
              onClick={() => applyCameraPreset('overview')}
              title="Reset sudut kamera"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 bg-slate-50 border border-slate-200 rounded-lg cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
