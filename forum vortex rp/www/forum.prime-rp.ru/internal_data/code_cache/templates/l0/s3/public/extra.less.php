<?php
// FROM HASH: be5b51c22bd812d08269aca1abe25a96
return array(
'code' => function($__templater, array $__vars, $__extensions = null)
{
	$__finalCompiled = '';
	$__finalCompiled .= '.userBanner {
    font-size: 75%;
    font-weight: 400;
    font-style: normal;
    padding: 1px 6px;
    border: 1px solid transparent;
    border-radius: 2px;
    text-align: center;
    display: inline-block;
}
.userBanner.userBanner--staff {
    color: white;
	background: #eb2e4a;
    background-color: #eb2e4a;
    border-color: #eb2e4a;
    box-shadow: 0px 0px 7px #eb2e4a;
}

' . $__templater->includeTemplate('evolverp_fonts.less', $__vars) . '
' . $__templater->includeTemplate('evolverp_app_nav.less', $__vars) . '
' . $__templater->includeTemplate('evolverp_app_body.less', $__vars) . '
' . $__templater->includeTemplate('evolverp_app_footer.less', $__vars) . '
' . $__templater->includeTemplate('evolverp_node_list.less', $__vars) . '
' . $__templater->includeTemplate('evolverp_structured_list.less', $__vars) . '
' . $__templater->includeTemplate('evolverp_editor_base.less', $__vars) . '
' . $__templater->includeTemplate('evolverp_core_input.less', $__vars);
	return $__finalCompiled;
}
);