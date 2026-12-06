---
layout: archive
title: ""
permalink: /research/
author_profile: true
---

<style>
.paper-tags {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 0.25em;
  margin-left: 0.35em;
  vertical-align: middle;
}

.paper-tags > span {
  display: inline-block;
  padding: 0.08em 0.6em;
  border-radius: 1em;
  background: rgba(22, 78, 171, 0.10);
  color: #164eab;
  font-size: 0.58em;
  font-weight: 500;
  line-height: 1.5;
  white-space: nowrap;
}
</style>

## Working Papers
--- 

### Forecast Information: A Practitioner’s Guide to Incorporating AI Predictions Into Empirical Measurement <span class="paper-tags"><span>AI Forecasting</span><span>Decision Theory</span></span><br/>
with Dmitry Taubinsky<br/>
[Draft, December 2026](https://arxiv.org/abs/2612.02894)

<details class="paper-abstract" markdown="1">
<summary>Abstract</summary>

Evaluating product changes using A/B tests, conjoint analyses, and quasi-experiments is time-consuming, expensive, and often still leaves a meaningful margin for error. We develop a statistical framework for using auxiliary forecasts, such as those produced by agentic AI, to augment these empirical analyses. We characterize the optimal use of the forecasts, both in isolation and in combination with empirical estimates. To compare the value of different forecasting methodologies, we introduce _forecast information_ as the fraction of the variation in the forecasts attributable to the underlying true values of the product changes, and provide a method for estimating it from a small set of population moments. We show that forecast information is a sufficient statistic for the value of the auxiliary forecasts in prediction and --- under joint normality of true values and forecasts --- in decision making, with higher forecast information implying greater value. We apply our framework to agentic AI forecasts of the impacts of over 1,500 product changes evaluated via A/B tests at Amazon. Forecast information increases with model capability and with access to in-context examples from other A/B tests. Augmenting A/B test estimates with forecasts from a higher-capability model given such examples improves prediction accuracy and decision making as much as increasing each A/B test's sample size by 38 percent and 37 percent, respectively.

</details>

### Evaluating A/B Testing Methodologies via Sample Splitting: Theory and Practice <span class="paper-tags"><span>A/B Testing</span><span>Decision Theory</span></span>
with James McQueen and Miikka Rokkanen<br/>
[Draft, December 2026](https://arxiv.org/abs/2512.03366)

<details class="paper-abstract" markdown="1">
<summary>Abstract</summary>

We develop a theoretical framework for using sample splitting to evaluate A/B testing methodologies when true impacts are unobserved. Because a methodology is applied to only a subset of each test's data, the performance measured under sample splitting generally differs from its full-sample performance. For a broad class of performance criteria for point estimators and decision rules, we construct estimators that are unbiased and consistent for average performance under sample splitting, derive their asymptotic distributions, and provide asymptotically valid confidence intervals for average performance and comparisons across methodologies. We account for dependence across repeated partitions, characterize the bias-variance trade-offs governing split design, and show that some methodologies can be evaluated using only test-level summary statistics. We validate our theoretical results through simulations and apply the framework to historical A/B tests from Amazon, comparing conventional estimators and decision rules with empirical Bayes alternatives. We find that the empirical Bayes posterior mean reduces estimated mean squared error. When decision rules launch the same fraction of changes, the empirical Bayes rule increases the estimated average impact among those launched. These gains occur despite rejection of a distributional implication of the model. We conclude with implementation guidance for practitioners evaluating new estimators and decision rules in large-scale A/B testing programs.

</details>

### Rewarding Noise: Incentives in Decentralized A/B Testing <span class="paper-tags"><span>Mechanism Design</span><span>A/B Testing</span></span>
[Draft, October 2026](https://arxiv.org/abs/2610.19512)

<details class="paper-abstract" markdown="1">
<summary>Abstract</summary>

Many firms that run A/B tests struggle with low statistical power, increasing the risk that launch decisions are driven by noise rather than true impact. We argue that in decentralized organizations, low power can reflect misaligned incentives: product teams choose what and how to test on a customer-facing experience to maximize their private reward, while the experience owner sets evaluation rules and launch criteria to optimize the experience. We formalize this interaction via a principal-agent model and show that evaluating tests using raw impact estimates creates a reward to sampling noise. Correctly calibrated posterior-mean evaluation removes this reward and creates a local incentive to reallocate toward fewer, more precise tests of more ambitious ideas. Using data on A/B tests run at Amazon, we document patterns consistent with these model predictions. After an Amazon experience shifted to posterior-mean-based evaluation in 2024, test volume declined while both precision and the dispersion of true impacts increased, more than doubling signal-to-noise ratios. Our results highlight that A/B testing methodologies can shape not only measurement and launch decisions, but which tests are pursued in the first place.

</details>

## Conference Papers
--- 

### Robust Estimation of Prior Parameters in Normal-Normal Empirical Bayes <span class="paper-tags"><span>Empirical Bayes</span><span>Robust Statistics</span></span>
with Manu Burson<br/>
Conference on Digital Experimentation (CODE) at MIT (2026)<br/>
[Extended abstract](https://www.amazon.science/publications/robust-estimation-of-prior-parameters-in-normal-normal-empirical-bayes)

<details class="paper-abstract" markdown="1">
<summary>Abstract</summary>

Many large-scale A/B testing systems leverage normal-normal empirical Bayes models to improve estimates of treatment impacts and launch decisions. We show that in these models maximum likelihood estimates of the variance of true impacts can be sensitive to a small number of extreme observations. We propose a bounded influence maximum likelihood estimator (BIMLE) that downweights such observations in proportion to their inconsistency with the model, reducing sensitivity while retaining the full sample in estimation. Absent extreme observations, BIMLE coincides with the standard MLE. In an application to A/B tests run at Amazon, BIMLE reduces instability in the estimated prior variance by over 50 percent while downweighting less than 0.1 percent of observations. 

</details>

### Statistical Power Calculations Revisited: Incorporating Beliefs About Effect Sizes <span class="paper-tags"><span>Decision Theory</span><span>Experimental Design</span></span>
with Melany Gualavisi and Lorenzo Masoero<br/>
Conference on Digital Experimentation (CODE) at MIT (2025)<br/>
[Extended abstract](https://www.amazon.science/publications/statistical-power-calculations-revisited-incorporating-beliefs-about-effect-sizes)<br/>
[Recognized as Amazon Science's 7th most-viewed publication in 2025](https://www.amazon.science/blog/the-10-most-viewed-publications-of-2025?utm_campaign=the-10-most-viewed-publications-of-2025&utm_medium=organic-asw&utm_source=linkedin&utm_content=2025-12-31-the-10-most-viewed-publications-of-2025&utm_term=2025-december)

<details class="paper-abstract" markdown="1">
<summary>Abstract</summary>

In A/B testing, statistical power depends on both the variance of estimated impacts and the distribution of true impacts. Traditional power calculations, however, focus solely on the variance of estimated impacts. In this paper, we present two approaches to connecting power calculations to beliefs about the distribution of true impacts. First, we show how frequentists can compute “prior-informed average power” by taking a weighted average of conventional power across different effect sizes, with weights based on how likely that effect size is believed to occur. Second, we show how Bayesians can compute “Bayesian decision power” by taking a weighted average of the probability of meeting a launch or dial down criteria across different effect sizes, with weights again based on how likely that effect size is believed to occur. These approaches enable A/B testing tools to provide more realistic and informative assessments of statistical power. 

</details>

### Overcoming the Winner’s Curse: Leveraging Bayesian Inference to Improve Estimates of the Impact of Features Launched via A/B Tests <span class="paper-tags"><span>Empirical Bayes</span><span>Selection Bias</span></span>
Conference on Digital Experimentation (CODE) at MIT (2024)<br/>
[Extended abstract](https://www.amazon.science/publications/overcoming-the-winners-curse-leveraging-bayesian-inference-to-improve-estimates-of-the-impact-of-features-launched-via-a-b-tests)

<details class="paper-abstract" markdown="1">
<summary>Abstract</summary>

Many data-driven companies measure the impact of product groups and allocate resources across them based on the estimated impacts of features they launch via A/B tests. In this doc, we show that, when based on a standard frequentist estimator of the impact of features, this practice can significantly overstate the impact of product groups and distort the allocation of resources. When this practice is instead based on a Bayesian estimator of the impact of features, there are no such problems when the underlying prior beliefs regarding the distribution of true impacts are correctly specified. To help assess performance of the estimators in practice, we conduct simulations, allowing for different forms of misspecification in prior beliefs regarding the distribution of true impacts. In these simulations, we find that the Bayesian estimator generally outperforms the frequentist estimator, even under certain forms of misspecification. We use both the frequentist and Bayesian estimators to measure cumulative impacts across A/B tests at Amazon, highlighting differences in their overall magnitude and their distribution across product groups.

</details>

## Published Papers
--- 

### The Effect of SNAP on the Composition of Purchased Foods: Evidence and Implications <span class="paper-tags"><span>Public Economics</span><span>Consumer Behavior</span></span><br/>
with Justine Hastings and Jesse Shapiro<br/>
American Economic Journal: Economic Policy 13, no. 3 (2021): 277-315<br/>
[Manuscript](../files/snap_nutrition.pdf); [Appendix](../files/nutr_online.pdf)

<details class="paper-abstract" markdown="1">
<summary>Abstract</summary>

We use detailed data from a large retail panel to study the effect of participation in the Supplemental Nutrition Assistance Program (SNAP) on the composition and nutrient content of foods purchased for at-home consumption. We find that the effect of SNAP participation is small relative to the cross-sectional variation in most of the outcomes we consider. Estimates from a model relating the composition of a household’s food purchases to the household’s current level of food spending imply that closing the gap in food spending between high- and low-SES households would not close the gap in summary measures of food healthfulness.

</details>

## Resting Papers 
--- 

### Does Punishment Compel Payment? Driver's License Suspensions and Fine Delinquency <span class="paper-tags"><span>Causal Inference</span><span>Public Economics</span></span><br/>
[Draft, March 2020](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=3545324)

<details class="paper-abstract" markdown="1">
<summary>Abstract</summary> 

Many state and local governments use the threat of driver's license suspension (DLS) to compel the payment of fines and fees. In this paper, I provide the first quasi-experimental evidence on the efficacy of such threats. Using administrative records from the City of Chicago, I estimate the effect of receiving a threat of DLS on the payment of traffic fines. To isolate the causal effect of receiving a threat, I exploit cross-sectional variation in exposure to a change in the enforcement of DLS policy in a fuzzy difference-in-differences research design. Receiving a threat of DLS increases traffic fine payment by $658 on average over the four years following receipt, representing 40 percent of the average traffic fine debt among drivers in my sample. The effect is significantly smaller among drivers with vehicles registered to higher-poverty ZIP Codes. My estimates suggest that eliminating DLS for the non-payment of traffic fines would reduce annual traffic fine revenue in the city by 4.5 percent. 

</details>
