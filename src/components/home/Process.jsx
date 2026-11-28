import { memo } from 'react';

/* Static markup converted 1:1 from the original HTML.
   It never re-renders on purpose: the original vanilla JS (lucide icons, mascot,
   dropdowns, carousel, ...) decorates this DOM after mount. */
function Process() {
  return (
      <section className="section-process">
        <div className="container">
          <div className="intro-header-block">
            <span className="section-kicker reveal-scale">
              Execution Framework
            </span>
            {" "}
            <h2 className="section-headline reveal-text">
              From Idea to Implementation.
            </h2>
            {" "}
            <p className="body-lead reveal-line" style={{margin: "0 auto", overflow: "hidden"}}>
              <span style={{display: "block"}}>
                A disciplined, six-stage engineering methodology that keeps project decisions clear from discovery through delivery.
              </span>
            </p>
          </div>
          {" "}
          <div className="process-steps-track">
            <div className="process-step-node card-tilt-3d">
              <span className="step-order-badge">
                STAGE 01
              </span>
              {" "}
              <h3 className="step-node-name">
                Understand
              </h3>
              {" "}
              <p className="step-node-desc">
                Understand the client's requirements, operational friction points, and unique business challenges.
              </p>
            </div>
            <div className="process-step-node card-tilt-3d">
              <span className="step-order-badge">
                STAGE 02
              </span>
              {" "}
              <h3 className="step-node-name">
                Plan
              </h3>
              {" "}
              <p className="step-node-desc">
                Define the solution architecture, essential modules, database schemas, and implementation roadmap.
              </p>
            </div>
            <div className="process-step-node card-tilt-3d">
              <span className="step-order-badge">
                STAGE 03
              </span>
              {" "}
              <h3 className="step-node-name">
                Design
              </h3>
              {" "}
              <p className="step-node-desc">
                Create intuitive, ergonomic and professional user experiences tailored to daily operator workflows.
              </p>
            </div>
            <div className="process-step-node card-tilt-3d">
              <span className="step-order-badge">
                STAGE 04
              </span>
              {" "}
              <h3 className="step-node-name">
                Develop
              </h3>
              {" "}
              <p className="step-node-desc">
                Build scalable, secure and reliable software solutions utilizing high-performance modern tech stacks.
              </p>
            </div>
            <div className="process-step-node card-tilt-3d">
              <span className="step-order-badge">
                STAGE 05
              </span>
              {" "}
              <h3 className="step-node-name">
                Deliver
              </h3>
              {" "}
              <p className="step-node-desc">
                Conduct rigorous quality assurance, hardware testing, data migration, and on-schedule deployment.
              </p>
            </div>
            <div className="process-step-node card-tilt-3d">
              <span className="step-order-badge">
                STAGE 06
              </span>
              {" "}
              <h3 className="step-node-name">
                Support
              </h3>
              {" "}
              <p className="step-node-desc">
                Provide ongoing technical assistance, proactive monitoring, security updates, and performance tuning.
              </p>
            </div>
          </div>
        </div>
      </section>
  );
}

export default memo(Process);
