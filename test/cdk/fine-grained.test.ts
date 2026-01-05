import {Template} from 'aws-cdk-lib/assertions';
import {App} from "aws-cdk-lib";
import CdkSampleApigwWithAuth0 = require('../../lib/cdk-sample-apigw-with-auth0-stack');

test('Resources', () => {
    const app = new App();
    // WHEN
    const stack = new CdkSampleApigwWithAuth0.CdkSampleApigwWithAuth0Stack(app, 'MyTestStack', {
        jwksUri: 'dummy',
        audience: 'dummy',
        issuer: 'dummy',
        env: {region: 'ap-northeast-1'}
    });
    // THEN
    const template = Template.fromStack(stack);
    template.hasResourceProperties('AWS::ApiGateway::RestApi', {
        Name: 'Api'
    });
    template.hasResourceProperties('AWS::ApiGateway::Deployment', {});
    template.hasResourceProperties('AWS::ApiGateway::Stage', {
        StageName: 'prod'
    });
    template.hasResourceProperties('AWS::Lambda::LayerVersion', {
        CompatibleRuntimes: ['nodejs18.x'],
        Description: 'Node.js modules layer'
    });
    template.hasResourceProperties('AWS::Lambda::Function', {
        Handler: 'index.handler',
        Runtime: 'nodejs18.x'
    });
    template.hasResourceProperties('AWS::Lambda::Function', {
        Handler: 'handler-authorizer-auth.handler',
        Runtime: 'nodejs18.x',
        Description: 'For custom authorizer'
    });
    template.hasResourceProperties('AWS::ApiGateway::Authorizer', {
        IdentityValidationExpression: '^Bearer [-0-9a-zA-Z._]*$'
    });
});
