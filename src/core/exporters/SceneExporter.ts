import * as THREE from 'three';
import { GLTFExporter } from 'three-stdlib';
import { STLExporter } from 'three-stdlib';
import { OBJExporter } from 'three-stdlib';

export class SceneExporter {
  /**
   * Helper to trigger a browser file download
   */
  private static downloadFile(blob: Blob, filename: string) {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(link.href);
  }

  /**
   * Export to binary .GLB or JSON .GLTF
   */
  public static exportGLTF(scene: THREE.Object3D, filename: string = 'model.glb', binary: boolean = true) {
    const exporter = new GLTFExporter();
    exporter.parse(
      scene,
      (gltf) => {
        if (gltf instanceof ArrayBuffer) {
          const blob = new Blob([gltf], { type: 'application/octet-stream' });
          this.downloadFile(blob, filename.endsWith('.glb') ? filename : `${filename}.glb`);
        } else {
          const output = JSON.stringify(gltf, null, 2);
          const blob = new Blob([output], { type: 'application/json' });
          this.downloadFile(blob, filename.endsWith('.gltf') ? filename : `${filename}.gltf`);
        }
      },
      (error) => {
        console.error('Error exporting GLTF:', error);
      },
      { binary }
    );
  }

  /**
   * Export to 3D-printable .STL format
   */
  public static exportSTL(scene: THREE.Object3D, filename: string = 'model.stl') {
    const exporter = new STLExporter();
    const result = exporter.parse(scene, { binary: true });
    const buffer = typeof result === 'string' ? result : (result as any).buffer;
    const blob = new Blob([buffer], { type: 'application/octet-stream' });
    this.downloadFile(blob, filename.endsWith('.stl') ? filename : `${filename}.stl`);
  }

  /**
   * Export to .OBJ format
   */
  public static exportOBJ(scene: THREE.Object3D, filename: string = 'model.obj') {
    const exporter = new OBJExporter();
    const result = exporter.parse(scene);
    const blob = new Blob([result as string], { type: 'text/plain' });
    this.downloadFile(blob, filename.endsWith('.obj') ? filename : `${filename}.obj`);
  }
}
