#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib/core';
import { CdkFirstAppStack } from '../lib/cdk-first-app-stack';

const app = new cdk.App();
new CdkFirstAppStack(app, 'CdkFirstAppStack', {
  
});
