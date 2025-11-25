// Generated from grammar/ReqSpec.g4 by ANTLR 4.9.0-SNAPSHOT


import { ParseTreeListener } from "antlr4ts/tree/ParseTreeListener";

import { BinaryLogicalContext } from "./ReqSpecParser";
import { UnaryNotContext } from "./ReqSpecParser";
import { ParensContext } from "./ReqSpecParser";
import { ComparisonContext } from "./ReqSpecParser";
import { AtomExprContext } from "./ReqSpecParser";
import { SpecificationContext } from "./ReqSpecParser";
import { SystemDeclContext } from "./ReqSpecParser";
import { FeatureDeclContext } from "./ReqSpecParser";
import { InputDeclContext } from "./ReqSpecParser";
import { OutputDeclContext } from "./ReqSpecParser";
import { PreconditionDeclContext } from "./ReqSpecParser";
import { PostconditionDeclContext } from "./ReqSpecParser";
import { RuleDeclContext } from "./ReqSpecParser";
import { ExprContext } from "./ReqSpecParser";
import { AtomContext } from "./ReqSpecParser";
import { OperatorContext } from "./ReqSpecParser";
import { LogicalOpContext } from "./ReqSpecParser";
import { IdListContext } from "./ReqSpecParser";


/**
 * This interface defines a complete listener for a parse tree produced by
 * `ReqSpecParser`.
 */
export interface ReqSpecListener extends ParseTreeListener {
	/**
	 * Enter a parse tree produced by the `binaryLogical`
	 * labeled alternative in `ReqSpecParser.expr`.
	 * @param ctx the parse tree
	 */
	enterBinaryLogical?: (ctx: BinaryLogicalContext) => void;
	/**
	 * Exit a parse tree produced by the `binaryLogical`
	 * labeled alternative in `ReqSpecParser.expr`.
	 * @param ctx the parse tree
	 */
	exitBinaryLogical?: (ctx: BinaryLogicalContext) => void;

	/**
	 * Enter a parse tree produced by the `unaryNot`
	 * labeled alternative in `ReqSpecParser.expr`.
	 * @param ctx the parse tree
	 */
	enterUnaryNot?: (ctx: UnaryNotContext) => void;
	/**
	 * Exit a parse tree produced by the `unaryNot`
	 * labeled alternative in `ReqSpecParser.expr`.
	 * @param ctx the parse tree
	 */
	exitUnaryNot?: (ctx: UnaryNotContext) => void;

	/**
	 * Enter a parse tree produced by the `parens`
	 * labeled alternative in `ReqSpecParser.expr`.
	 * @param ctx the parse tree
	 */
	enterParens?: (ctx: ParensContext) => void;
	/**
	 * Exit a parse tree produced by the `parens`
	 * labeled alternative in `ReqSpecParser.expr`.
	 * @param ctx the parse tree
	 */
	exitParens?: (ctx: ParensContext) => void;

	/**
	 * Enter a parse tree produced by the `comparison`
	 * labeled alternative in `ReqSpecParser.expr`.
	 * @param ctx the parse tree
	 */
	enterComparison?: (ctx: ComparisonContext) => void;
	/**
	 * Exit a parse tree produced by the `comparison`
	 * labeled alternative in `ReqSpecParser.expr`.
	 * @param ctx the parse tree
	 */
	exitComparison?: (ctx: ComparisonContext) => void;

	/**
	 * Enter a parse tree produced by the `atomExpr`
	 * labeled alternative in `ReqSpecParser.expr`.
	 * @param ctx the parse tree
	 */
	enterAtomExpr?: (ctx: AtomExprContext) => void;
	/**
	 * Exit a parse tree produced by the `atomExpr`
	 * labeled alternative in `ReqSpecParser.expr`.
	 * @param ctx the parse tree
	 */
	exitAtomExpr?: (ctx: AtomExprContext) => void;

	/**
	 * Enter a parse tree produced by `ReqSpecParser.specification`.
	 * @param ctx the parse tree
	 */
	enterSpecification?: (ctx: SpecificationContext) => void;
	/**
	 * Exit a parse tree produced by `ReqSpecParser.specification`.
	 * @param ctx the parse tree
	 */
	exitSpecification?: (ctx: SpecificationContext) => void;

	/**
	 * Enter a parse tree produced by `ReqSpecParser.systemDecl`.
	 * @param ctx the parse tree
	 */
	enterSystemDecl?: (ctx: SystemDeclContext) => void;
	/**
	 * Exit a parse tree produced by `ReqSpecParser.systemDecl`.
	 * @param ctx the parse tree
	 */
	exitSystemDecl?: (ctx: SystemDeclContext) => void;

	/**
	 * Enter a parse tree produced by `ReqSpecParser.featureDecl`.
	 * @param ctx the parse tree
	 */
	enterFeatureDecl?: (ctx: FeatureDeclContext) => void;
	/**
	 * Exit a parse tree produced by `ReqSpecParser.featureDecl`.
	 * @param ctx the parse tree
	 */
	exitFeatureDecl?: (ctx: FeatureDeclContext) => void;

	/**
	 * Enter a parse tree produced by `ReqSpecParser.inputDecl`.
	 * @param ctx the parse tree
	 */
	enterInputDecl?: (ctx: InputDeclContext) => void;
	/**
	 * Exit a parse tree produced by `ReqSpecParser.inputDecl`.
	 * @param ctx the parse tree
	 */
	exitInputDecl?: (ctx: InputDeclContext) => void;

	/**
	 * Enter a parse tree produced by `ReqSpecParser.outputDecl`.
	 * @param ctx the parse tree
	 */
	enterOutputDecl?: (ctx: OutputDeclContext) => void;
	/**
	 * Exit a parse tree produced by `ReqSpecParser.outputDecl`.
	 * @param ctx the parse tree
	 */
	exitOutputDecl?: (ctx: OutputDeclContext) => void;

	/**
	 * Enter a parse tree produced by `ReqSpecParser.preconditionDecl`.
	 * @param ctx the parse tree
	 */
	enterPreconditionDecl?: (ctx: PreconditionDeclContext) => void;
	/**
	 * Exit a parse tree produced by `ReqSpecParser.preconditionDecl`.
	 * @param ctx the parse tree
	 */
	exitPreconditionDecl?: (ctx: PreconditionDeclContext) => void;

	/**
	 * Enter a parse tree produced by `ReqSpecParser.postconditionDecl`.
	 * @param ctx the parse tree
	 */
	enterPostconditionDecl?: (ctx: PostconditionDeclContext) => void;
	/**
	 * Exit a parse tree produced by `ReqSpecParser.postconditionDecl`.
	 * @param ctx the parse tree
	 */
	exitPostconditionDecl?: (ctx: PostconditionDeclContext) => void;

	/**
	 * Enter a parse tree produced by `ReqSpecParser.ruleDecl`.
	 * @param ctx the parse tree
	 */
	enterRuleDecl?: (ctx: RuleDeclContext) => void;
	/**
	 * Exit a parse tree produced by `ReqSpecParser.ruleDecl`.
	 * @param ctx the parse tree
	 */
	exitRuleDecl?: (ctx: RuleDeclContext) => void;

	/**
	 * Enter a parse tree produced by `ReqSpecParser.expr`.
	 * @param ctx the parse tree
	 */
	enterExpr?: (ctx: ExprContext) => void;
	/**
	 * Exit a parse tree produced by `ReqSpecParser.expr`.
	 * @param ctx the parse tree
	 */
	exitExpr?: (ctx: ExprContext) => void;

	/**
	 * Enter a parse tree produced by `ReqSpecParser.atom`.
	 * @param ctx the parse tree
	 */
	enterAtom?: (ctx: AtomContext) => void;
	/**
	 * Exit a parse tree produced by `ReqSpecParser.atom`.
	 * @param ctx the parse tree
	 */
	exitAtom?: (ctx: AtomContext) => void;

	/**
	 * Enter a parse tree produced by `ReqSpecParser.operator`.
	 * @param ctx the parse tree
	 */
	enterOperator?: (ctx: OperatorContext) => void;
	/**
	 * Exit a parse tree produced by `ReqSpecParser.operator`.
	 * @param ctx the parse tree
	 */
	exitOperator?: (ctx: OperatorContext) => void;

	/**
	 * Enter a parse tree produced by `ReqSpecParser.logicalOp`.
	 * @param ctx the parse tree
	 */
	enterLogicalOp?: (ctx: LogicalOpContext) => void;
	/**
	 * Exit a parse tree produced by `ReqSpecParser.logicalOp`.
	 * @param ctx the parse tree
	 */
	exitLogicalOp?: (ctx: LogicalOpContext) => void;

	/**
	 * Enter a parse tree produced by `ReqSpecParser.idList`.
	 * @param ctx the parse tree
	 */
	enterIdList?: (ctx: IdListContext) => void;
	/**
	 * Exit a parse tree produced by `ReqSpecParser.idList`.
	 * @param ctx the parse tree
	 */
	exitIdList?: (ctx: IdListContext) => void;
}

