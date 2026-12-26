[![Interactive Robot Kinematics — 3D simulator with a four-axis SCARA arm](simulator.webp)](https://vtavakkoli.github.io/interactive-robot-kinematics/)

[**Open the simulator**](https://vtavakkoli.github.io/interactive-robot-kinematics/) · [Run locally](#run-locally) · [Contribute](CONTRIBUTING.md) · [MIT license](LICENSE)

## Try the four-axis arm

1. Drag **q1** and **q2** to rotate the links. Watch the X and Y coordinates change under **End-effector pose**.
2. Increase **q3** to lower the tool. Rotate **q4** to change its orientation without moving the wrist.
3. Choose **Reset robot**, then **Move to target**. The violet marker shows the requested position. Its dashed line drops to the XY plane.
4. Switch on **Joint frames** to see how each local coordinate system moves. Use **Top**, **Front** or **Side** to inspect the chain from a fixed direction.

Drag to orbit, right-drag to pan and scroll to zoom. On a touchscreen, use one finger to orbit and two to pan or pinch. **Fit robot to view** recentres the model.

## Build a custom chain

Use **Add joint** to append a revolute or prismatic joint. Edit the unshaded Denavit–Hartenberg (DH) cells directly. Press **Enter** to save or **Escape** to cancel. The orange cells follow the joint controls.

| Parameter | Meaning | Unit | Controlled by |
| --- | --- | --- | --- |
| α | Link twist | Degrees | DH table |
| a | Link length | Metres | DH table |
| d | Link offset | Metres | Slider for prismatic joints, table otherwise |
| θ | Joint angle | Degrees | Slider for revolute joints, table otherwise |

**Standard DH** uses joints numbered from 1. **Modified DH (Craig)** uses joints numbered from 0. Changing the convention reinterprets the current values, so the resulting arm can change shape.

### Reading the results

The simulator reports the final DH frame relative to the robot base, with Z pointing up. Position is in metres. Roll, pitch and yaw use degrees and the ZYX rotation convention. The gripper extends beyond the frame origin.

Inverse kinematics uses a Jacobian transpose update for position only. It stops within 5 mm of the target or after 500 iterations. A different starting pose may help if the solver stops early. The model illustrates kinematics and does not enforce mechanical limits or check collisions.

## Run locally

Open `index.html` in a WebGL-enabled browser, or serve the project locally.

```bash
git clone https://github.com/vtavakkoli/interactive-robot-kinematics.git
cd interactive-robot-kinematics
python -m http.server 8000
```

Open [localhost:8000](http://localhost:8000). The simulator runs in a single HTML file and loads Three.js r128 and OrbitControls from CDNs. An internet connection is required to fetch these dependencies. No build step or application server is needed.

## Roadmap

- Joint limits and singularity diagnostics
- Improved inverse kinematics and trajectory planning
- URDF and robot configuration import and export

## Project

Created by **Vahid Tavakkoli** for robotics education and experimentation. Contributions are welcome. Read the [contribution guide](CONTRIBUTING.md) and [changelog](CHANGELOG.md).

Copyright © 2026 Vahid Tavakkoli. Released under the [MIT license](LICENSE).

## Six-axis industrial presets

Choose **Starting model** to load UR3e, UR5e, UR10e, UR16e, UR20 or UR30. Confirm to replace the current chain. Reset restores the selected preset. Each includes an editable standard DH table, a bent starting pose and a nearby reachable position target. Select SCARA to return to the original exercise.

Geometry uses [Universal Robots' nominal DH parameters](https://www.universal-robots.com/articles/ur/application-installation/dh-parameters-for-calculations-of-kinematics-and-dynamics/) in metres and degrees. The rendered housings and gripper are illustrative. Frame 6 is the flange. The simulator omits installation calibration, joint limits and collision checks. Use only for education.
