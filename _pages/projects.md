---
layout: project
title: projects
permalink: /projects/
description: open research projects of AISA
nav: true
nav_order: 3
---

<!-- pages/projects.md -->
## Ongoing Research Projects
---
<div class="table-responsive funded-projects">
  <table class="table project-table">
    <thead>
      <tr>
        <th>Title</th>
        <th>Period</th>
        <th>Institute</th>
      </tr>
    </thead>
    <tbody>
    {% for project in site.data.projects.projects %}
      {% if project.active == true %}
      <tr>
        <td>{{ project.title | escape }}</td>
        <td class="project-period">{{ project.start | escape }} – {{ project.end | escape }}</td>
        <td>{{ project.institute | escape }}</td>
      </tr>
      {% endif %}
    {% endfor %}
    </tbody>
  </table>
</div>

<br>
## Target Applications
---
{% include figure.liquid loading="eager" width="85%" path="assets/img/app.png" class="rounded mx-auto d-block" %}
<div class="caption">
    Applications, analysis methods, and architecture-aware optimization.
</div>

 효율적인 AI 시스템 연구는 다양한 응용을 실제 워크로드로 구체화하고 그 실행
특성을 측정하는 것에서 시작합니다. AISA는 언어와 에이전트, 로보틱스, 그래프,
뇌공학과 유전체학, 동적 신경망에 이르는 응용에서 모델의 연산, 메모리 접근,
데이터 이동과 동적 실행 특성을 분석합니다.

- *Language & Agentic AI* (LLM inference, reasoning, tool use, test-time scaling)
  {% cite nvidia2025gr00tn1 --file app %}
- *Vision-Language-Action & Robotics* (multimodal perception, action generation, robot integration)
  {% cite kim2025reasoning --file app %},
- *Graph Intelligence* (approximate nearest-neighbor search, graph analytics, GNNs)
  {% cite malkov2018hnsw --file app %}
- *Emerging Cross-domain AI* (neurotechnology, BCI, genomics, and biological sequences)
  {% cite wang2025eegmamba --file app %} {% cite nguyen2023hyenadna --file app %}
- *Dynamic Neural Networks* (speculative decoding, early exit, mixture-of-experts, dynamic compilation)
  {% cite leviathan2023specdec --file app %}
  {% cite torchcompile --file app %}
{: .highlight}

응용마다 모델과 데이터는 다르지만 분석 절차는 공유됩니다. 프로파일링과 tracing으로
실행 시간, 연산, 메모리 접근과 통신을 측정하고, benchmarking과 simulation으로
설계 대안을 비교하며, performance modeling으로 병목과 확장성을 설명합니다. 특히
computer architecture는 연산 장치, 메모리 계층, 데이터 이동과 병렬 실행의 상호작용을
해석하고 소프트웨어부터 하드웨어까지 적절한 최적화 지점을 찾는 핵심 기반입니다.

#### Recommended Background
 - *Core courses:* Data Structures and Algorithms, Linear Algebra, Probability, and introductory Machine Learning
 - *Model foundations:* Deep Neural Networks, Attention, and Transformers
 - *Practical tools:* Linux, Python, and PyTorch
 - *Systems foundation:* Computer Architecture and basic performance analysis
 - *Domain extensions:* LLMs for language, VLA Models and ROS 2 for robotics
{: .highlight1}

<br><br>
## References
---
<div class="publications reference" id="bib1">
{% bibliography --file app --cited --template bib_wo_thumbnail --group_by none %}
</div>

<br><br>
## System-level Optimization (HW & SW Co-design)
---

<div class="only-light">
  {% include figure.liquid loading="eager" width="40%" path="assets/img/computer_system-light.png" class="rounded mx-auto d-block" %}
</div>
<div class="only-dark">
  {% include figure.liquid loading="eager" width="40%" path="assets/img/computer_system.png" class="rounded mx-auto d-block" %}
</div>
<div class="caption">
   A basic cross-layer view of computing systems, from workloads and software to architecture and hardware.
</div>

 AI 워크로드의 성능은 모델만이 아니라 프레임워크, 컴파일러, 런타임, 운영체제,
메모리 계층과 가속기 구조의 상호작용으로 결정됩니다. AISA는 한 계층의 국소적인
개선에 머물지 않고, 측정과 모델링을 통해 병목의 원인을 찾은 뒤 필요한 계층을
함께 바꾸는 cross-layer co-design을 연구합니다.

- *Computer Architecture and Algorithm for Acceleration* (ISA Extension,
  Performance Modeling)
  {% cite a3acceleratingn --file ours %}, {% cite typedarchitectu --file ours %},
  {% cite anedrambasedapp --file ours %}, {% cite acceleratinggen --file ours %}
- *System Software Optimization* (DNN Compiler, Runtime, Scheduler)
  {% cite layerweaveraqos --file ours %}, {% cite layerweavermaxi --file ours %},
  {% cite angulardistance --file ours %}, {% cite aportableautoma --file ours %}
- *Light-weight Performance Estimation and Simulation* (Analytical/Hybrid Modeling, AI-based Estimation)
  {% cite layerweaveraqos --file ours %}, {% cite layerweavermaxi --file ours %}
{: .highlight}

구체적인 워크로드와 플랫폼을 정한 뒤 다음 방법을 조합하여 설계를 개선합니다.

1. 프로파일링과 성능 모델링으로 병목 및 확장성 한계를 정량화
2. 커널 결합, 양자화와 근사화로 연산 및 데이터 이동을 경량화
3. 스케줄링, 병렬화와 메모리 관리를 통해 자원 활용률을 개선
4. 명령어 집합과 가속기 구조를 워크로드 특성에 맞게 공동 설계

위 연구는 결국 *"주어진 서비스와 제약조건에서 어떤 시스템 설계가 가장
효율적인가?"*라는 질문에 답하는 과정입니다. 아이디어는 재현 가능한 실험,
정확한 비교 기준, 그리고 소프트웨어와 하드웨어에 대한 근거 있는 분석으로 검증합니다.

#### Recommended Background
 - *Foundations:* Computer System Programming, Operating Systems, and Computer Architecture
 - *Implementation tools:* Linux, C/C++, Python, Git, profiling, and debugging
 - *Software systems track:* Compilers, runtimes, parallel programming, and performance optimization
 - *Hardware systems track:* Digital logic, RTL design, memory systems, and accelerator architecture
{: .highlight1}

#### 관련 개발보드 및 컴퓨터
 - NVIDIA Jetson AGX Orin (Embedded GPU Dev. Board - Robotics, Automobile, Edge Server, etc.)
 - NVIDIA Jetson Nano (IoT GPU Dev. Board - Tiny Robots, Sensors, etc.)
 - High-end CPU Server w/ NVIDIA RTX 3090 (Consumer GPU)
 - Alveo U280 for RISC-V CPU + NPU (Open-source Gemmini) Simulation


<br><br>
## References
---
<div class="publications reference" id="bib2">
{% bibliography --file ours --cited --query @inproceedings --template bib_wo_thumbnail --group_by none %}
</div>
<!-- spacing for anchors -->
<div style="height: 650px;"></div>
