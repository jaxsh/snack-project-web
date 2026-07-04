declare namespace API {
  type ApiResponse<T = any> = {
    code: string | null;
    msg: string;
    data: T;
    success?: boolean;
  };

  type LoginResult = {
    redirectUrl?: string;
  };

  type LoginParams = {
    username?: string;
    password?: string;
    autoLogin?: boolean;
    type?: string;
  };

  type SysUserVO = {
    id: number;
    username: string;
    realName?: string;
    nickname?: string;
    avatar?: string;
    gender?: number;
    genderLabel?: string;
    birthday?: string;
    remark?: string;
    createTime?: string;
    updateTime?: string;
    status: number;
    statusLabel?: string;
    mobile?: string;
    email?: string;
    expireDate?: string;
    roleCodes?: string[];
    orgCodes?: string[];
    sessions?: SysSessionVO[];
    oauthVO?: OAuthUserVO;
  };

  type SysSessionVO = {
    sessionId: string;
    username: string;
    lastRequest: string;
  };

  type OAuthUserVO = {
    id: number;
    username: string;
    mobile?: string;
    email?: string;
    enabled?: number;
    enabledLabel?: string;
    locked?: number;
    lockedLabel?: string;
    expired?: number;
    expiredLabel?: string;
    createTime?: string;
    updateTime?: string;
    initialPassword?: number;
    initialPasswordLabel?: string;
    mfaEnabled?: number;
    passwordExpireTime?: string;
  };

  type MfaSetupVO = {
    secret: string;
    otpauthUri: string;
  };

  type CurrentUser = SysUserVO;

  type UpdatePasswordParams = {
    password?: string;
  };

  type SysUserDTO = {
    username?: string;
    realName?: string;
    nickname?: string;
    avatar?: string | null;
    gender?: number;
    birthday?: string | null;
    remark?: string | null;
    roleCodes?: string[];
    orgCodes?: string[];
    status?: number;
    mobile?: string;
    email?: string;
    password?: string;
    expireDate?: string | null;
  };

  type PageResult<T> = {
    records: T[];
    total: number;
    size: number;
    current: number;
    pages: number;
  };

  type SysRoleVO = {
    id: number;
    roleName: string;
    roleCode: string;
    roleDesc?: string;
    status: number;
    statusLabel?: string;
    createTime?: string;
  };

  type SysRoleDTO = {
    roleName?: string;
    roleCode?: string;
    roleDesc?: string;
    status?: number;
    resourceIds?: number[];
  };

  type SysResourceVO = {
    id: number;
    parentId?: number;
    name: string;
    type: number;
    typeLabel?: string;
    permission?: string;
    path?: string;
    component?: string;
    method?: string;
    methodLabel?: string;
    icon?: string;
    sortOrder?: number;
    visible?: number;
    visibleLabel?: string;
    status: number;
    statusLabel?: string;
    createTime?: string;
  };

  type SysResourceDTO = {
    parentId?: number;
    name?: string;
    type?: number;
    permission?: string;
    path?: string;
    component?: string;
    method?: string;
    icon?: string;
    sortOrder?: number;
    visible?: number;
    status?: number;
  };

  type TreeNode<T> = {
    data: T;
    children: TreeNode<T>[];
  };

  type SysFileVO = {
    id: number;
    url: string;
    originalName?: string;
    fileSize?: number;
    contentType?: string;
    extension?: string;
  };

  type SysSchedulerJobVO = {
    id: number;
    jobName: string;
    jobClassName: string;
    cronExpression: string;
    jobData?: string;
    status: number;
    statusLabel?: string;
    description?: string;
    createTime?: string;
    updateTime?: string;
  };

  type SysSchedulerJobDTO = {
    jobName?: string;
    jobClassName?: string;
    cronExpression?: string;
    jobData?: string;
    status?: number;
    description?: string;
  };

  type SysSchedulerJobLogVO = {
    id: number;
    jobId: number;
    jobName: string;
    createTime?: string;
    updateTime?: string;
    duration: number;
    status: number;
    errorMessage?: string;
  };

  type SysOrgVO = {
    id: number;
    orgCode: string;
    orgName: string;
    shortName?: string;
    parentCode?: string;
    level: number;
    levelName?: string;
    ancestors?: string;
    province?: string;
    city?: string;
    district?: string;
    address?: string;
    contactName?: string;
    contactPhone?: string;
    sortOrder?: number;
    status: number;
    statusLabel?: string;
    createTime?: string;
    updateTime?: string;
  };

  type SysOrgLevelNameVO = {
    id: number;
    rootId: number;
    level: number;
    levelName: string;
  };

  type SysOrgLevelNameDTO = {
    rootId?: number;
    level?: number;
    levelName?: string;
  };

  type SysOrgDTO = {
    orgName?: string;
    shortName?: string;
    parentCode?: string;
    province?: string;
    city?: string;
    district?: string;
    address?: string;
    contactName?: string;
    contactPhone?: string;
    sortOrder?: number;
    status?: number;
    levelNames?: SysOrgLevelNameDTO[];
  };

  type SysIdRuleSegmentVO = {
    id: number;
    segmentOrder: number;
    segmentType: string;
    segmentTypeLabel?: string;
    config: Record<string, any>;
  };

  type SysIdRuleVO = {
    id: number;
    ruleCode: string;
    ruleName: string;
    description?: string;
    resetCycle: string;
    resetCycleLabel?: string;
    segments: SysIdRuleSegmentVO[];
    createTime?: string;
    updateTime?: string;
  };

  type SysIdRuleSegmentDTO = {
    segmentType?: string;
    config?: Record<string, any>;
  };

  type SysIdRuleDTO = {
    ruleCode?: string;
    ruleName?: string;
    description?: string;
    resetCycle?: string;
    segments?: SysIdRuleSegmentDTO[];
  };

  type SysLoginLogVO = {
    id: number;
    username: string;
    action: string;
    actionLabel?: string;
    ipAddress: string;
    userAgent?: string;
    sessionId?: string;
    failureReason?: string;
    createTime?: string;
  };

  type SysDictTypeVO = {
    id: number;
    dictName: string;
    dictType: string;
    status: number;
    statusLabel?: string;
    sortOrder: number;
    remark?: string;
    createTime?: string;
    updateTime?: string;
  };

  type SysDictTypeDTO = {
    dictName?: string;
    dictType?: string;
    status?: number;
    sortOrder?: number;
    remark?: string;
  };

  type SysDictDataVO = {
    id: number;
    dictType: string;
    dictLabel: string;
    dictValue: string;
    cssClass?: string;
    listClass?: string;
    isDefault: number;
    isDefaultLabel?: string;
    status: number;
    statusLabel?: string;
    sortOrder: number;
    remark?: string;
    createTime?: string;
    updateTime?: string;
  };

  type SysDictDataDTO = {
    dictType?: string;
    dictLabel?: string;
    dictValue?: string;
    cssClass?: string;
    listClass?: string;
    isDefault?: number;
    status?: number;
    sortOrder?: number;
    remark?: string;
  };

  type SysMessageTemplateVO = {
    id: number;
    templateCode: string;
    templateName: string;
    templateType: string;
    templateTypeLabel?: string;
    title?: string;
    content?: string;
    templateConfig?: Record<string, any>;
    status: number;
    statusLabel?: string;
    remark?: string;
    createTime?: string;
    updateTime?: string;
  };

  type SysMessageTemplateDTO = {
    id?: number;
    templateCode: string;
    templateName: string;
    templateType: string;
    title?: string;
    content?: string;
    templateConfig?: Record<string, any>;
    status?: number;
    remark?: string;
  };
}
