export function CloudStack() {
  return (
    <section className="hp-feature-detail hp-cloud-stack" id="cloud-providers" aria-labelledby="cloud-providers-title">
      <h2 className="hp-h2" id="cloud-providers-title">Where your model runs</h2>
      <p>These are the services Hyperparameter connects to when you train a model, store project files, or use your model in an app.</p>
      <dl className="hp-feature-steps">
        <div>
          <dt><a href="https://modal.com/">Modal</a></dt>
          <dd>Runs training in the cloud when your project is set up to use it.</dd>
        </div>
        <div>
          <dt><a href="https://fluid.sh/">Fluid Compute</a></dt>
          <dd>Connect a Fluid account to check your balance and limits. You can compare its published rates in the training cost tools on Pricing.</dd>
        </div>
        <div>
          <dt><a href="https://aws.amazon.com/s3/">Amazon Web Services</a></dt>
          <dd>Amazon S3 can store your examples and model files, depending on how your project is set up.</dd>
        </div>
        <div>
          <dt><a href="/guides/cerebellum-cloud">Cerebellum Cloud</a></dt>
          <dd>Our only provider for running hosted models. Once setup is approved and ready, it runs your model when your app asks for an answer.</dd>
        </div>
      </dl>
      <a href="/deployment">See how an approved model goes live</a>
    </section>
  );
}
