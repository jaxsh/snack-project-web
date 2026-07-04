export default {
  // ==========================================
  // 通用多语言配置 (Common i18n Configuration)
  // ==========================================

  // 动作 (Actions)
  'pages.common.action.ok': 'OK',
  'pages.common.action.confirm': 'Confirm',
  'pages.common.action.cancel': 'Cancel',
  'pages.common.action.columnLabel': 'Actions',
  'pages.common.action.create': 'Create',
  'pages.common.action.edit': 'Edit',
  'pages.common.action.modify': 'Modify',
  'pages.common.action.delete': 'Delete',
  'pages.common.action.batchDelete': 'Batch Delete',
  'pages.common.action.clearSelection': 'Clear Selection',
  'pages.common.action.confirmDelete': 'Confirm Delete',
  'pages.common.action.reset': 'Reset',
  'pages.common.action.save': 'Save',
  'pages.common.action.backToHome': 'Back Home',
  'pages.common.action.modifyField': 'Change {field}',
  'pages.common.action.bindField': 'Bind {field}',
  'pages.common.action.unbindField': 'Unbind {field}',
  'pages.common.action.bind': 'Bind',
  'pages.common.action.unbind': 'Unbind',
  'pages.common.action.changeAvatar': 'Change Avatar',
  'pages.common.action.add': 'Add',
  'pages.common.action.preview': 'Preview',
  'pages.common.action.detail': 'Detail',

  // 交互结果反馈 (Interaction Feedback)
  'pages.common.feedback.create.success': 'Created successfully',
  'pages.common.feedback.update.success': 'Updated successfully',
  'pages.common.feedback.delete.success': 'Deleted successfully',
  'pages.common.feedback.save.success': 'Saved successfully',
  'pages.common.feedback.failed': 'Operation failed',
  'pages.common.feedback.delete.confirm':
    'Are you sure you want to delete {name}?',
  'pages.common.feedback.batchDelete.confirm':
    'Are you sure you want to delete these {count} items?',

  // 通用字段 (Common Fields)
  'pages.common.fields.createTime': 'Create Time',
  'pages.common.fields.updateTime': 'Update Time',
  'pages.common.fields.status': 'Status',
  'pages.common.fields.remark': 'Remark',

  // 数据字典 (Dictionaries)
  'pages.common.dict.status.label': 'Status',
  'pages.common.dict.status.enabled': 'Enabled',
  'pages.common.dict.status.disabled': 'Disabled',
  'pages.common.dict.status.success': 'Success',
  'pages.common.dict.status.fail': 'Fail',
  'pages.common.dict.yesNo.yes': 'Yes',
  'pages.common.dict.yesNo.no': 'No',
  'pages.common.dict.gender.label': 'Gender',
  'pages.common.dict.gender.unknown': 'Unknown',
  'pages.common.dict.gender.male': 'Male',
  'pages.common.dict.gender.female': 'Female',
  'pages.common.dict.passwordStrength.label': 'Strength: ',
  'pages.common.dict.passwordStrength.weak': 'Weak',
  'pages.common.dict.passwordStrength.medium': 'Medium',
  'pages.common.dict.passwordStrength.strong': 'Strong',
  'pages.common.dict.theme.auto': 'Follow system',
  'pages.common.dict.theme.light': 'Light Theme',
  'pages.common.dict.theme.dark': 'Dark Theme',

  // 校验规则与占位符 (Validation & Placeholders)
  'pages.common.validation.placeholder.input': 'Please enter {field}',
  'pages.common.validation.placeholder.select': 'Please select {field}',
  'pages.common.validation.required': '{field} is required!',
  'pages.common.validation.invalid': 'Invalid {field} format!',
  'pages.common.validation.maxLength': '{field} cannot exceed {max} characters',
  'pages.common.validation.rangeLength':
    '{field} length must be between {min} and {max} characters',
  'pages.common.validation.passwordPattern':
    'Password must contain uppercase and lowercase letters, numbers, and special characters!',
  'pages.common.validation.imageFormat': 'Only JPG/PNG images are allowed!',
  'pages.common.validation.imageSize': 'Image size cannot exceed 2MB!',
  'pages.common.validation.json': 'Please enter valid JSON format data',

  // 文案 (Text)
  'pages.common.text.bound': 'Bound',
  'pages.common.text.unbound': 'Unbound',
  'pages.common.text.themeSwitch': 'Switch Theme',
  'pages.common.text.langSwitch': 'Switch Language',
  'pages.common.text.selectedCount': '{count} item(s) selected',
  'pages.common.text.changePasswordTitle': 'Change Account Password',

  // ==========================================
  // 各业务页面专属配置 (Page Specific Configuration)
  // ==========================================

  // 404/403/500 Pages
  'pages.404.text.subTitle': 'Sorry, the page you visited does not exist.',
  'pages.403.text.subTitle':
    'Sorry, you are not authorized to access this page.',
  'pages.500.text.subTitle': 'Sorry, something went wrong on the server.',

  // Login Page
  'pages.login.text.layoutTitle':
    'Ant Design is the most influential web design specification in Xihu district',
  'pages.login.text.accountLoginTab': 'Account Login',
  'pages.login.text.phoneLoginTab': 'Phone Login',
  'pages.login.text.captchaCountdown': 's later',
  'pages.login.text.loginWith': 'Login with :',
  'pages.login.action.getVerificationCode': 'Get Captcha',
  'pages.login.action.forgotPassword': 'Forgot Password ?',
  'pages.login.action.submit': 'Login',
  'pages.login.feedback.success': 'Login successfully!',
  'pages.login.fields.username': 'Username',
  'pages.login.fields.password': 'Password',
  'pages.login.fields.mobile': 'Mobile',
  'pages.login.fields.captcha': 'Captcha',
  'pages.login.fields.rememberMe': 'Remember me',

  // Change Password Page
  'pages.changePassword.text.description':
    'Your password is temporary or has expired. Please update it to continue.',
  'pages.changePassword.feedback.success':
    'Password changed successfully, redirecting…',
  'pages.changePassword.fields.newPassword': 'New Password',
  'pages.changePassword.fields.confirmPassword': 'Confirm New Password',
  'pages.changePassword.validation.confirmPassword.placeholder':
    'Please confirm your new password',
  'pages.changePassword.validation.confirmPassword.required':
    'Please confirm your new password!',
  'pages.changePassword.validation.confirmPassword.mismatch':
    'The passwords entered twice do not match!',
  'pages.verifyMfa.text.title': 'MFA Verification',
  'pages.verifyMfa.text.description':
    'Enter the 6-digit code displayed in your authenticator app',
  'pages.verifyMfa.action.submit': 'Verify',
  'pages.verifyMfa.fields.code': 'Verification Code',
  'pages.verifyMfa.feedback.success': 'Verified successfully, redirecting…',

  // Account Settings
  'pages.settings.text.menuBase': 'Basic Settings',
  'pages.settings.text.menuSecurity': 'Security Settings',

  // Account Settings - Basic
  'pages.security.text.mfaTitle': 'MFA Device',
  'pages.security.text.mfaDescription':
    'Scan the QR code with your authenticator app and enter the 6-digit code to complete binding. If your app already has an entry for this account, skip scanning and just enter the code.',
  'pages.security.text.mfaDisableConfirm':
    'Login will no longer require two-factor verification. Are you sure you want to unbind?',
  'pages.security.validation.mfaCode':
    'Please enter a 6-digit verification code',

  // User Management
  'pages.system.user.feedback.resetPassword.success': 'Password reset',
  'pages.system.user.feedback.unlock.success': 'Account unlocked',
  'pages.system.user.feedback.revoke.success': 'Forced offline',
  'pages.system.user.feedback.resetMfa.success': 'MFA reset successfully',
  'pages.system.user.action.unlock': 'Unlock',
  'pages.system.user.action.revoke': 'Force Offline',
  'pages.system.user.action.resetPassword': 'Reset Password',
  'pages.system.user.action.resetMfa': 'Reset MFA',
  'pages.system.user.text.resetPasswordTitle': 'Reset Password - {username}',
  'pages.system.user.text.resetMfaConfirm':
    'Are you sure you want to reset MFA for {name}? The user will need to re-bind their authenticator.',
  'pages.system.user.text.detailTitle': 'User Details - {username}',
  'pages.system.user.text.tabBasic': 'Basic Info',
  'pages.system.user.text.tabUpms': 'UPMS & Roles',
  'pages.system.user.text.tabSecurity': 'Security & Account',
  'pages.system.user.text.expireNever': 'Never Expire',
  'pages.system.user.text.authInfoTitle': 'Authentication Info',

  // User Management fields label
  'pages.system.user.fields.username': 'Username',
  'pages.system.user.fields.password': 'Password',
  'pages.system.user.fields.newPassword': 'New Password',
  'pages.system.user.fields.confirmPassword': 'Confirm New Password',
  'pages.system.user.fields.nickname': 'Nickname',
  'pages.system.user.fields.realName': 'Real Name',
  'pages.system.user.fields.avatar': 'Avatar',
  'pages.system.user.fields.gender': 'Gender',
  'pages.system.user.fields.birthday': 'Birthday',
  'pages.system.user.fields.mobile': 'Mobile Number',
  'pages.system.user.fields.email': 'Email Address',
  'pages.system.user.fields.lastActiveTime': 'Last Active',
  'pages.system.user.fields.roleCodes': 'Roles',
  'pages.system.user.fields.orgCodes': 'Organizations',
  'pages.system.user.fields.expireDate': 'Account Expiry Date',
  'pages.system.user.fields.expireDateTip': 'Leave empty for no expiry',
  'pages.system.user.fields.locked': 'Locked',
  'pages.system.user.fields.initialPassword': 'Initial Password',
  'pages.system.user.fields.mfaEnabled': 'MFA',
  'pages.system.user.fields.credentialStatus': 'Password Expired',
  'pages.system.user.fields.passwordExpireTime': 'Password Expiry Time',
  'pages.system.user.fields.passwordExpireTime.never': 'Never',
  'pages.system.user.fields.activeSession': 'Active Session ({id})',
  'pages.system.user.fields.mfaCode': 'Verification Code',

  // Role Management
  'pages.system.role.fields.roleName': 'Role Name',
  'pages.system.role.fields.roleCode': 'Role Code',
  'pages.system.role.fields.roleDesc': 'Description',
  'pages.system.role.fields.resources': 'Resources',
  'pages.system.role.action.assignResources': 'Resources',
  'pages.system.role.text.assignResourcesTitle': 'Resources - {roleName}',
  'pages.system.role.placeholder.searchResources': 'Search resources',
  'pages.system.role.action.expandAll': 'Expand All',
  'pages.system.role.action.collapseAll': 'Collapse All',
  'pages.system.role.action.checkAll': 'Select All',
  'pages.system.role.action.uncheckAll': 'Clear All',
  'pages.system.role.text.selectedCount': '{count} selected',

  // Permission Management
  'pages.system.resource.fields.parentId': 'Parent',
  'pages.system.resource.fields.name': 'Name',
  'pages.system.resource.fields.type': 'Type',
  'pages.system.resource.fields.permission': 'Permission',
  'pages.system.resource.fields.path': 'Path',
  'pages.system.resource.fields.component': 'Component',
  'pages.system.resource.fields.icon': 'Icon',
  'pages.system.resource.fields.sortOrder': 'Sort Order',
  'pages.system.resource.fields.visible': 'Visible',
  'pages.system.resource.fields.method': 'Method',
  'pages.system.resource.type.menu': 'Menu',
  'pages.system.resource.type.button': 'Button',
  'pages.system.resource.type.api': 'API',
  'pages.system.resource.action.addChild': 'Add Child',
  'pages.system.resource.action.deleteWithChildren':
    'This will also delete all child resources. Continue?',
  'pages.system.resource.disableChildren.confirm':
    'Disabling this will also disable all child resources. Continue?',

  // Scheduler Job Management
  'pages.system.schedulerJob.fields.jobName': 'Job Name',
  'pages.system.schedulerJob.fields.jobClassName': 'Job Class Name',
  'pages.system.schedulerJob.fields.cronExpression': 'Cron Expression',
  'pages.system.schedulerJob.fields.jobData': 'Job Data',
  'pages.system.schedulerJob.fields.description': 'Description',
  'pages.system.schedulerJob.action.trigger': 'Trigger Now',
  'pages.system.schedulerJob.action.log': 'Execution Logs',
  'pages.system.schedulerJob.feedback.trigger.success':
    'Trigger request sent successfully',
  'pages.system.schedulerJob.log.drawerTitle': 'Execution Logs - {jobName}',
  'pages.system.schedulerJob.log.fields.id': 'Log ID',
  'pages.system.schedulerJob.log.fields.jobName': 'Job Name',
  'pages.system.schedulerJob.log.fields.duration': 'Duration (ms)',
  'pages.system.schedulerJob.log.fields.status': 'Status',
  'pages.system.schedulerJob.log.fields.errorMessage': 'Error Message',
  'pages.system.schedulerJob.log.fields.createTime': 'Execution Time',
  'pages.system.schedulerJob.log.error.details': 'Error Details',
  'pages.system.schedulerJob.trigger.confirm.title': 'Manual Execution',
  'pages.system.schedulerJob.trigger.confirm.description':
    'Are you sure you want to manually trigger job {name}?',

  // ==========================================
  // ID Rule Management
  // ==========================================
  'pages.system.idRule.fields.ruleCode': 'Rule Code',
  'pages.system.idRule.fields.ruleName': 'Rule Name',
  'pages.system.idRule.fields.description': 'Description',
  'pages.system.idRule.fields.resetCycle': 'Reset Cycle',
  'pages.system.idRule.fields.segmentType': 'Format Type',
  'pages.system.idRule.fields.config.value': 'Fixed Value',
  'pages.system.idRule.fields.config.pattern': 'Date Pattern',
  'pages.system.idRule.fields.config.length': 'Length',
  'pages.system.idRule.fields.config.key': 'Argument Key',
  'pages.system.idRule.steps.basicInfo': 'Basic Info',
  'pages.system.idRule.steps.segments': 'ID Format',

  'pages.system.idRule.dict.resetCycle.NEVER': 'Never Reset',
  'pages.system.idRule.dict.resetCycle.DAILY': 'Daily Reset',
  'pages.system.idRule.dict.resetCycle.MONTHLY': 'Monthly Reset',
  'pages.system.idRule.dict.resetCycle.YEARLY': 'Yearly Reset',
  'pages.system.idRule.dict.segmentType.FIXED': 'Fixed String',
  'pages.system.idRule.dict.segmentType.DATE': 'Date Time',
  'pages.system.idRule.dict.segmentType.SEQUENCE': 'Sequence',
  'pages.system.idRule.dict.segmentType.RANDOM': 'Random Number',
  'pages.system.idRule.dict.segmentType.ARG': 'Dynamic Argument',
  'pages.system.idRule.preview.label': 'Preview',
  'pages.system.idRule.validation.segmentsRequired':
    'Please add at least one format item',

  // ==========================================
  // Login Log
  // ==========================================
  'pages.system.loginLog.fields.username': 'Username',
  'pages.system.loginLog.fields.action': 'Action',
  'pages.system.loginLog.fields.ipAddress': 'IP Address',
  'pages.system.loginLog.fields.userAgent': 'Browser',
  'pages.system.loginLog.fields.sessionId': 'Session ID',

  'pages.system.loginLog.fields.failureReason': 'Failure Reason',
  'pages.system.loginLog.dict.action.LOGIN_SUCCESS': 'Login Success',
  'pages.system.loginLog.dict.action.LOGIN_FAILURE': 'Login Failed',
  'pages.system.loginLog.dict.action.LOGOUT': 'Logout',

  // ==========================================
  // Dictionary Management
  // ==========================================
  'pages.system.dict.fields.dictName': 'Dict Name',
  'pages.system.dict.fields.dictType': 'Dict Type',
  'pages.system.dict.fields.sortOrder': 'Sort Order',
  'pages.system.dict.fields.remark': 'Remark',
  'pages.system.dict.fields.dictLabel': 'Label',
  'pages.system.dict.fields.dictValue': 'Value',
  'pages.system.dict.fields.cssClass': 'CSS Class',
  'pages.system.dict.fields.listClass': 'List Class',
  'pages.system.dict.fields.isDefault': 'Is Default',
  'pages.system.dict.action.manageData': 'Data',
  'pages.system.dict.data.drawerTitle': 'Dict Data - {dictName}',

  // Message Template
  'pages.system.messageTemplate.fields.templateCode': 'Template Code',
  'pages.system.messageTemplate.fields.templateName': 'Template Name',
  'pages.system.messageTemplate.fields.templateType': 'Template Type',
  'pages.system.messageTemplate.fields.templateType.mail': 'Email',
  'pages.system.messageTemplate.fields.templateType.sms': 'SMS',
  'pages.system.messageTemplate.fields.templateType.site': 'In-site Message',
  'pages.system.messageTemplate.fields.title': 'Title',
  'pages.system.messageTemplate.fields.content': 'Content',
  'pages.system.messageTemplate.fields.templateConfig': 'Template Config',
};
