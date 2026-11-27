export const controls = [
  {
    id: 'idempotency-key',
    name: 'Idempotency Key',
    risk: 'Duplicate operations caused by repeated requests.',
    whatYouBuild:
      'Store request keys and results atomically, replay matching requests and reject conflicting payloads using the same key.',
    runnableEvidence:
      'Send the same request twice and verify that only one operation occurs.',
    observability:
      'Track duplicate_suppressed_total and structured duplicate-request events.',
    tradeOff: 'Additional storage, lookups and key expiry management.',
    remainingRisk:
      'Requests using different keys may still represent the same intended operation.',
  },
  {
    id: 'retry-with-backoff',
    name: 'Retry with Backoff',
    risk: 'Temporary dependency failures interrupt successful operations.',
    whatYouBuild:
      'Bounded retries with exponential backoff and jitter for operations that are safe to retry.',
    runnableEvidence:
      'Simulate two failures followed by success, then separately verify that persistent failures stop at the configured attempt limit.',
    observability: 'Track retry_attempts_total and retry_exhausted_total.',
    tradeOff: 'Additional latency and dependency load.',
    remainingRisk: 'Retries cannot resolve prolonged dependency outages.',
  },
  {
    id: 'circuit-breaker',
    name: 'Circuit Breaker',
    risk: 'Repeated dependency failures consume resources and contribute to cascading failures.',
    whatYouBuild:
      'Implement closed, open and half-open states with a configured failure threshold and recovery window.',
    runnableEvidence:
      'Trigger the failure threshold, verify that downstream calls are blocked while open, and test recovery through a successful probe.',
    observability:
      'Track breaker_state, breaker_open_total and short_circuited_total.',
    tradeOff:
      'Requests may receive degraded responses or be rejected while the circuit is open.',
    remainingRisk:
      'Incorrect thresholds can cause unnecessary trips or delayed protection.',
  },
  {
    id: 'backpressure-limit',
    name: 'Backpressure Limit',
    risk: 'Incoming work exceeds processing capacity.',
    whatYouBuild:
      'Implement a bounded queue or concurrency limit with explicit overload handling.',
    runnableEvidence:
      'Simulate traffic beyond capacity and verify that the queue remains bounded.',
    observability: 'Track queue_depth and requests_rejected_total.',
    tradeOff: 'Some requests may be delayed or rejected.',
    remainingRisk: 'Sustained overload can still reduce availability.',
  },
  {
    id: 'structured-logging',
    name: 'Structured Logging and Trace IDs',
    risk: 'Developers cannot investigate failures across multiple services.',
    whatYouBuild:
      'Structured logs with propagated trace identifiers and safe diagnostic metadata.',
    runnableEvidence:
      'Verify that related service events contain the same trace identifier.',
    observability: 'Correlated logs, request durations and error-rate metrics.',
    tradeOff: 'Increased storage costs and instrumentation effort.',
    remainingRisk:
      'Missing instrumentation or sampling may hide relevant events.',
  },
  {
    id: 'cost-guard',
    name: 'Cost Guard',
    risk: 'Excessive AI model usage creates unexpected costs.',
    whatYouBuild: 'Enforce configured input and output token limits.',
    runnableEvidence:
      'Submit oversized input and verify that the configured limit is enforced through rejection or controlled truncation.',
    observability: 'Track tokens_per_request and cap_enforced_total.',
    tradeOff:
      'Input truncation or shorter responses may reduce output quality.',
    remainingRisk:
      'High request volumes can still create substantial aggregate costs.',
  },
]
