import { expect } from 'chai';
import sinon from 'sinon';
import kue from 'kue';
import createPushNotificationsJobs from './8-job';

const queue = kue.createQueue();

const mockJobs = [
  {
    phoneNumber: '4153518780',
    message: 'This is the code 1234 to verify your account',
  },
  {
    phoneNumber: '4153518781',
    message: 'This is the code 4562 to verify your account',
  },
];

describe('createPushNotificationsJobs', () => {
  let consoleSpy;

  before(() => {
    queue.testMode.enter();
  });

  beforeEach(() => {
    consoleSpy = sinon.spy(console, 'log');
  });

  afterEach(() => {
    consoleSpy.restore();
    queue.testMode.clear();
  });

  after(() => {
    queue.testMode.clear();
    queue.testMode.exit();
  });

  it('display a error message if jobs is not an array', () => {
    expect(() => createPushNotificationsJobs('not an array', queue))
      .to.throw(Error, 'Jobs is not an array');
    expect(() => createPushNotificationsJobs({ phoneNumber: '4153518780' }, queue))
      .to.throw(Error, 'Jobs is not an array');
    expect(queue.testMode.jobs.length).to.equal(0);
  });

  it('does not create any job for an empty array', () => {
    createPushNotificationsJobs([], queue);
    expect(queue.testMode.jobs.length).to.equal(0);
  });

  it('create two new jobs to the queue', () => {
    createPushNotificationsJobs(mockJobs, queue);
    expect(queue.testMode.jobs.length).to.equal(2);
  });

  it('logs the creation of each job with its id', () => {
    createPushNotificationsJobs(mockJobs, queue);
    const [first, second] = queue.testMode.jobs;
    expect(consoleSpy.calledWith(`Notification job created: ${first.id}`)).to.equal(true);
    expect(consoleSpy.calledWith(`Notification job created: ${second.id}`)).to.equal(true);
  });

  it('logs when a job is completed', () => {
    createPushNotificationsJobs([mockJobs[0]], queue);
    const [job] = queue.testMode.jobs;
    job.emit('complete');
    expect(consoleSpy.calledWith(`Notification job ${job.id} completed`)).to.equal(true);
  });

  it('logs when a job fails', () => {
    createPushNotificationsJobs([mockJobs[0]], queue);
    const [job] = queue.testMode.jobs;
    job.emit('failed', new Error('Phone number 4153518780 is blacklisted'));
    expect(consoleSpy.calledWith(
      `Notification job ${job.id} failed: Error: Phone number 4153518780 is blacklisted`,
    )).to.equal(true);
  });

  it('logs the progress of a job', () => {
    createPushNotificationsJobs([mockJobs[0]], queue);
    const [job] = queue.testMode.jobs;
    job.emit('progress', 50);
    expect(consoleSpy.calledWith(`Notification job ${job.id} 50% complete`)).to.equal(true);
  });

  it('adds the jobs with the right data to push_notification_code_3', () => {
    createPushNotificationsJobs(mockJobs, queue);
    const { jobs } = queue.testMode;
    expect(jobs.length).to.equal(2);
    jobs.forEach((job, index) => {
      expect(job.type).to.equal('push_notification_code_3');
      expect(job.data).to.deep.equal(mockJobs[index]);
    });
  });
});
