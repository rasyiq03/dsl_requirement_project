grammar ReqSpec;

options { 
  language = TypeScript;
}

// Top-level
specification
    : systemDecl EOF
    ;

// System
systemDecl
    : 'system' ID '{' featureDecl+ '}'
    ;

// Feature
featureDecl
    : 'feature' ID '{'
        inputDecl*
        outputDecl+
        preconditionDecl*
        postconditionDecl*
        ruleDecl*
      '}'
    ;

// Declarations
inputDecl
    : 'input:' idList
    ;

outputDecl
    : 'output:' idList
    ;

preconditionDecl
    : 'precondition:' expr
    ;

postconditionDecl
    : 'postcondition:' expr
    ;

ruleDecl
    : 'rule' ':' expr
    ;

// Expressions (simple)
expr
    : expr logicalOp expr           # binaryLogical
    | 'not' expr                    # unaryNot
    | '(' expr ')'                  # parens
    | atom operator atom            # comparison
    | atom                          # atomExpr
    ;

atom
    : ID
    | NUMBER
    | STRING
    ;

operator
    : '==' | '!=' | '>=' | '<=' | '>' | '<'
    ;

logicalOp
    : 'and' | 'or'
    ;

// Helpers
idList
    : ID (',' ID)*
    ;

// Tokens
ID      : [a-zA-Z_][a-zA-Z_0-9]* ;
NUMBER  : [0-9]+ ;
STRING  : '"' (~["\\] | '\\' .)* '"' ;
WS      : [ \t\r\n]+ -> skip ;
LINE_COMMENT : '//' ~[\r\n]* -> skip ;
