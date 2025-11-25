// Generated from grammar/ReqSpec.g4 by ANTLR 4.9.0-SNAPSHOT


import { ATN } from "antlr4ts/atn/ATN";
import { ATNDeserializer } from "antlr4ts/atn/ATNDeserializer";
import { FailedPredicateException } from "antlr4ts/FailedPredicateException";
import { NotNull } from "antlr4ts/Decorators";
import { NoViableAltException } from "antlr4ts/NoViableAltException";
import { Override } from "antlr4ts/Decorators";
import { Parser } from "antlr4ts/Parser";
import { ParserRuleContext } from "antlr4ts/ParserRuleContext";
import { ParserATNSimulator } from "antlr4ts/atn/ParserATNSimulator";
import { ParseTreeListener } from "antlr4ts/tree/ParseTreeListener";
import { ParseTreeVisitor } from "antlr4ts/tree/ParseTreeVisitor";
import { RecognitionException } from "antlr4ts/RecognitionException";
import { RuleContext } from "antlr4ts/RuleContext";
//import { RuleVersion } from "antlr4ts/RuleVersion";
import { TerminalNode } from "antlr4ts/tree/TerminalNode";
import { Token } from "antlr4ts/Token";
import { TokenStream } from "antlr4ts/TokenStream";
import { Vocabulary } from "antlr4ts/Vocabulary";
import { VocabularyImpl } from "antlr4ts/VocabularyImpl";

import * as Utils from "antlr4ts/misc/Utils";

import { ReqSpecListener } from "./ReqSpecListener";
import { ReqSpecVisitor } from "./ReqSpecVisitor";


export class ReqSpecParser extends Parser {
	public static readonly T__0 = 1;
	public static readonly T__1 = 2;
	public static readonly T__2 = 3;
	public static readonly T__3 = 4;
	public static readonly T__4 = 5;
	public static readonly T__5 = 6;
	public static readonly T__6 = 7;
	public static readonly T__7 = 8;
	public static readonly T__8 = 9;
	public static readonly T__9 = 10;
	public static readonly T__10 = 11;
	public static readonly T__11 = 12;
	public static readonly T__12 = 13;
	public static readonly T__13 = 14;
	public static readonly T__14 = 15;
	public static readonly T__15 = 16;
	public static readonly T__16 = 17;
	public static readonly T__17 = 18;
	public static readonly T__18 = 19;
	public static readonly T__19 = 20;
	public static readonly T__20 = 21;
	public static readonly T__21 = 22;
	public static readonly ID = 23;
	public static readonly NUMBER = 24;
	public static readonly STRING = 25;
	public static readonly WS = 26;
	public static readonly LINE_COMMENT = 27;
	public static readonly RULE_specification = 0;
	public static readonly RULE_systemDecl = 1;
	public static readonly RULE_featureDecl = 2;
	public static readonly RULE_inputDecl = 3;
	public static readonly RULE_outputDecl = 4;
	public static readonly RULE_preconditionDecl = 5;
	public static readonly RULE_postconditionDecl = 6;
	public static readonly RULE_ruleDecl = 7;
	public static readonly RULE_expr = 8;
	public static readonly RULE_atom = 9;
	public static readonly RULE_operator = 10;
	public static readonly RULE_logicalOp = 11;
	public static readonly RULE_idList = 12;
	// tslint:disable:no-trailing-whitespace
	public static readonly ruleNames: string[] = [
		"specification", "systemDecl", "featureDecl", "inputDecl", "outputDecl", 
		"preconditionDecl", "postconditionDecl", "ruleDecl", "expr", "atom", "operator", 
		"logicalOp", "idList",
	];

	private static readonly _LITERAL_NAMES: Array<string | undefined> = [
		undefined, "'system'", "'{'", "'}'", "'feature'", "'input:'", "'output:'", 
		"'precondition:'", "'postcondition:'", "'rule'", "':'", "'not'", "'('", 
		"')'", "'=='", "'!='", "'>='", "'<='", "'>'", "'<'", "'and'", "'or'", 
		"','",
	];
	private static readonly _SYMBOLIC_NAMES: Array<string | undefined> = [
		undefined, undefined, undefined, undefined, undefined, undefined, undefined, 
		undefined, undefined, undefined, undefined, undefined, undefined, undefined, 
		undefined, undefined, undefined, undefined, undefined, undefined, undefined, 
		undefined, undefined, "ID", "NUMBER", "STRING", "WS", "LINE_COMMENT",
	];
	public static readonly VOCABULARY: Vocabulary = new VocabularyImpl(ReqSpecParser._LITERAL_NAMES, ReqSpecParser._SYMBOLIC_NAMES, []);

	// @Override
	// @NotNull
	public get vocabulary(): Vocabulary {
		return ReqSpecParser.VOCABULARY;
	}
	// tslint:enable:no-trailing-whitespace

	// @Override
	public get grammarFileName(): string { return "ReqSpec.g4"; }

	// @Override
	public get ruleNames(): string[] { return ReqSpecParser.ruleNames; }

	// @Override
	public get serializedATN(): string { return ReqSpecParser._serializedATN; }

	protected createFailedPredicateException(predicate?: string, message?: string): FailedPredicateException {
		return new FailedPredicateException(this, predicate, message);
	}

	constructor(input: TokenStream) {
		super(input);
		this._interp = new ParserATNSimulator(ReqSpecParser._ATN, this);
	}
	// @RuleVersion(0)
	public specification(): SpecificationContext {
		let _localctx: SpecificationContext = new SpecificationContext(this._ctx, this.state);
		this.enterRule(_localctx, 0, ReqSpecParser.RULE_specification);
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 26;
			this.systemDecl();
			this.state = 27;
			this.match(ReqSpecParser.EOF);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public systemDecl(): SystemDeclContext {
		let _localctx: SystemDeclContext = new SystemDeclContext(this._ctx, this.state);
		this.enterRule(_localctx, 2, ReqSpecParser.RULE_systemDecl);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 29;
			this.match(ReqSpecParser.T__0);
			this.state = 30;
			this.match(ReqSpecParser.ID);
			this.state = 31;
			this.match(ReqSpecParser.T__1);
			this.state = 33;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			do {
				{
				{
				this.state = 32;
				this.featureDecl();
				}
				}
				this.state = 35;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			} while (_la === ReqSpecParser.T__3);
			this.state = 37;
			this.match(ReqSpecParser.T__2);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public featureDecl(): FeatureDeclContext {
		let _localctx: FeatureDeclContext = new FeatureDeclContext(this._ctx, this.state);
		this.enterRule(_localctx, 4, ReqSpecParser.RULE_featureDecl);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 39;
			this.match(ReqSpecParser.T__3);
			this.state = 40;
			this.match(ReqSpecParser.ID);
			this.state = 41;
			this.match(ReqSpecParser.T__1);
			this.state = 45;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la === ReqSpecParser.T__4) {
				{
				{
				this.state = 42;
				this.inputDecl();
				}
				}
				this.state = 47;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			this.state = 49;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			do {
				{
				{
				this.state = 48;
				this.outputDecl();
				}
				}
				this.state = 51;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			} while (_la === ReqSpecParser.T__5);
			this.state = 56;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la === ReqSpecParser.T__6) {
				{
				{
				this.state = 53;
				this.preconditionDecl();
				}
				}
				this.state = 58;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			this.state = 62;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la === ReqSpecParser.T__7) {
				{
				{
				this.state = 59;
				this.postconditionDecl();
				}
				}
				this.state = 64;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			this.state = 68;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la === ReqSpecParser.T__8) {
				{
				{
				this.state = 65;
				this.ruleDecl();
				}
				}
				this.state = 70;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			this.state = 71;
			this.match(ReqSpecParser.T__2);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public inputDecl(): InputDeclContext {
		let _localctx: InputDeclContext = new InputDeclContext(this._ctx, this.state);
		this.enterRule(_localctx, 6, ReqSpecParser.RULE_inputDecl);
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 73;
			this.match(ReqSpecParser.T__4);
			this.state = 74;
			this.idList();
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public outputDecl(): OutputDeclContext {
		let _localctx: OutputDeclContext = new OutputDeclContext(this._ctx, this.state);
		this.enterRule(_localctx, 8, ReqSpecParser.RULE_outputDecl);
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 76;
			this.match(ReqSpecParser.T__5);
			this.state = 77;
			this.idList();
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public preconditionDecl(): PreconditionDeclContext {
		let _localctx: PreconditionDeclContext = new PreconditionDeclContext(this._ctx, this.state);
		this.enterRule(_localctx, 10, ReqSpecParser.RULE_preconditionDecl);
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 79;
			this.match(ReqSpecParser.T__6);
			this.state = 80;
			this.expr(0);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public postconditionDecl(): PostconditionDeclContext {
		let _localctx: PostconditionDeclContext = new PostconditionDeclContext(this._ctx, this.state);
		this.enterRule(_localctx, 12, ReqSpecParser.RULE_postconditionDecl);
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 82;
			this.match(ReqSpecParser.T__7);
			this.state = 83;
			this.expr(0);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public ruleDecl(): RuleDeclContext {
		let _localctx: RuleDeclContext = new RuleDeclContext(this._ctx, this.state);
		this.enterRule(_localctx, 14, ReqSpecParser.RULE_ruleDecl);
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 85;
			this.match(ReqSpecParser.T__8);
			this.state = 86;
			this.match(ReqSpecParser.T__9);
			this.state = 87;
			this.expr(0);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}

	public expr(): ExprContext;
	public expr(_p: number): ExprContext;
	// @RuleVersion(0)
	public expr(_p?: number): ExprContext {
		if (_p === undefined) {
			_p = 0;
		}

		let _parentctx: ParserRuleContext = this._ctx;
		let _parentState: number = this.state;
		let _localctx: ExprContext = new ExprContext(this._ctx, _parentState);
		let _prevctx: ExprContext = _localctx;
		let _startState: number = 16;
		this.enterRecursionRule(_localctx, 16, ReqSpecParser.RULE_expr, _p);
		try {
			let _alt: number;
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 101;
			this._errHandler.sync(this);
			switch ( this.interpreter.adaptivePredict(this._input, 6, this._ctx) ) {
			case 1:
				{
				_localctx = new UnaryNotContext(_localctx);
				this._ctx = _localctx;
				_prevctx = _localctx;

				this.state = 90;
				this.match(ReqSpecParser.T__10);
				this.state = 91;
				this.expr(4);
				}
				break;

			case 2:
				{
				_localctx = new ParensContext(_localctx);
				this._ctx = _localctx;
				_prevctx = _localctx;
				this.state = 92;
				this.match(ReqSpecParser.T__11);
				this.state = 93;
				this.expr(0);
				this.state = 94;
				this.match(ReqSpecParser.T__12);
				}
				break;

			case 3:
				{
				_localctx = new ComparisonContext(_localctx);
				this._ctx = _localctx;
				_prevctx = _localctx;
				this.state = 96;
				this.atom();
				this.state = 97;
				this.operator();
				this.state = 98;
				this.atom();
				}
				break;

			case 4:
				{
				_localctx = new AtomExprContext(_localctx);
				this._ctx = _localctx;
				_prevctx = _localctx;
				this.state = 100;
				this.atom();
				}
				break;
			}
			this._ctx._stop = this._input.tryLT(-1);
			this.state = 109;
			this._errHandler.sync(this);
			_alt = this.interpreter.adaptivePredict(this._input, 7, this._ctx);
			while (_alt !== 2 && _alt !== ATN.INVALID_ALT_NUMBER) {
				if (_alt === 1) {
					if (this._parseListeners != null) {
						this.triggerExitRuleEvent();
					}
					_prevctx = _localctx;
					{
					{
					_localctx = new BinaryLogicalContext(new ExprContext(_parentctx, _parentState));
					this.pushNewRecursionContext(_localctx, _startState, ReqSpecParser.RULE_expr);
					this.state = 103;
					if (!(this.precpred(this._ctx, 5))) {
						throw this.createFailedPredicateException("this.precpred(this._ctx, 5)");
					}
					this.state = 104;
					this.logicalOp();
					this.state = 105;
					this.expr(6);
					}
					}
				}
				this.state = 111;
				this._errHandler.sync(this);
				_alt = this.interpreter.adaptivePredict(this._input, 7, this._ctx);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.unrollRecursionContexts(_parentctx);
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public atom(): AtomContext {
		let _localctx: AtomContext = new AtomContext(this._ctx, this.state);
		this.enterRule(_localctx, 18, ReqSpecParser.RULE_atom);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 112;
			_la = this._input.LA(1);
			if (!((((_la) & ~0x1F) === 0 && ((1 << _la) & ((1 << ReqSpecParser.ID) | (1 << ReqSpecParser.NUMBER) | (1 << ReqSpecParser.STRING))) !== 0))) {
			this._errHandler.recoverInline(this);
			} else {
				if (this._input.LA(1) === Token.EOF) {
					this.matchedEOF = true;
				}

				this._errHandler.reportMatch(this);
				this.consume();
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public operator(): OperatorContext {
		let _localctx: OperatorContext = new OperatorContext(this._ctx, this.state);
		this.enterRule(_localctx, 20, ReqSpecParser.RULE_operator);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 114;
			_la = this._input.LA(1);
			if (!((((_la) & ~0x1F) === 0 && ((1 << _la) & ((1 << ReqSpecParser.T__13) | (1 << ReqSpecParser.T__14) | (1 << ReqSpecParser.T__15) | (1 << ReqSpecParser.T__16) | (1 << ReqSpecParser.T__17) | (1 << ReqSpecParser.T__18))) !== 0))) {
			this._errHandler.recoverInline(this);
			} else {
				if (this._input.LA(1) === Token.EOF) {
					this.matchedEOF = true;
				}

				this._errHandler.reportMatch(this);
				this.consume();
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public logicalOp(): LogicalOpContext {
		let _localctx: LogicalOpContext = new LogicalOpContext(this._ctx, this.state);
		this.enterRule(_localctx, 22, ReqSpecParser.RULE_logicalOp);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 116;
			_la = this._input.LA(1);
			if (!(_la === ReqSpecParser.T__19 || _la === ReqSpecParser.T__20)) {
			this._errHandler.recoverInline(this);
			} else {
				if (this._input.LA(1) === Token.EOF) {
					this.matchedEOF = true;
				}

				this._errHandler.reportMatch(this);
				this.consume();
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public idList(): IdListContext {
		let _localctx: IdListContext = new IdListContext(this._ctx, this.state);
		this.enterRule(_localctx, 24, ReqSpecParser.RULE_idList);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 118;
			this.match(ReqSpecParser.ID);
			this.state = 123;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la === ReqSpecParser.T__21) {
				{
				{
				this.state = 119;
				this.match(ReqSpecParser.T__21);
				this.state = 120;
				this.match(ReqSpecParser.ID);
				}
				}
				this.state = 125;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}

	public sempred(_localctx: RuleContext, ruleIndex: number, predIndex: number): boolean {
		switch (ruleIndex) {
		case 8:
			return this.expr_sempred(_localctx as ExprContext, predIndex);
		}
		return true;
	}
	private expr_sempred(_localctx: ExprContext, predIndex: number): boolean {
		switch (predIndex) {
		case 0:
			return this.precpred(this._ctx, 5);
		}
		return true;
	}

	public static readonly _serializedATN: string =
		"\x03\uC91D\uCABA\u058D\uAFBA\u4F53\u0607\uEA8B\uC241\x03\x1D\x81\x04\x02" +
		"\t\x02\x04\x03\t\x03\x04\x04\t\x04\x04\x05\t\x05\x04\x06\t\x06\x04\x07" +
		"\t\x07\x04\b\t\b\x04\t\t\t\x04\n\t\n\x04\v\t\v\x04\f\t\f\x04\r\t\r\x04" +
		"\x0E\t\x0E\x03\x02\x03\x02\x03\x02\x03\x03\x03\x03\x03\x03\x03\x03\x06" +
		"\x03$\n\x03\r\x03\x0E\x03%\x03\x03\x03\x03\x03\x04\x03\x04\x03\x04\x03" +
		"\x04\x07\x04.\n\x04\f\x04\x0E\x041\v\x04\x03\x04\x06\x044\n\x04\r\x04" +
		"\x0E\x045\x03\x04\x07\x049\n\x04\f\x04\x0E\x04<\v\x04\x03\x04\x07\x04" +
		"?\n\x04\f\x04\x0E\x04B\v\x04\x03\x04\x07\x04E\n\x04\f\x04\x0E\x04H\v\x04" +
		"\x03\x04\x03\x04\x03\x05\x03\x05\x03\x05\x03\x06\x03\x06\x03\x06\x03\x07" +
		"\x03\x07\x03\x07\x03\b\x03\b\x03\b\x03\t\x03\t\x03\t\x03\t\x03\n\x03\n" +
		"\x03\n\x03\n\x03\n\x03\n\x03\n\x03\n\x03\n\x03\n\x03\n\x03\n\x05\nh\n" +
		"\n\x03\n\x03\n\x03\n\x03\n\x07\nn\n\n\f\n\x0E\nq\v\n\x03\v\x03\v\x03\f" +
		"\x03\f\x03\r\x03\r\x03\x0E\x03\x0E\x03\x0E\x07\x0E|\n\x0E\f\x0E\x0E\x0E" +
		"\x7F\v\x0E\x03\x0E\x02\x02\x03\x12\x0F\x02\x02\x04\x02\x06\x02\b\x02\n" +
		"\x02\f\x02\x0E\x02\x10\x02\x12\x02\x14\x02\x16\x02\x18\x02\x1A\x02\x02" +
		"\x05\x03\x02\x19\x1B\x03\x02\x10\x15\x03\x02\x16\x17\x02~\x02\x1C\x03" +
		"\x02\x02\x02\x04\x1F\x03\x02\x02\x02\x06)\x03\x02\x02\x02\bK\x03\x02\x02" +
		"\x02\nN\x03\x02\x02\x02\fQ\x03\x02\x02\x02\x0ET\x03\x02\x02\x02\x10W\x03" +
		"\x02\x02\x02\x12g\x03\x02\x02\x02\x14r\x03\x02\x02\x02\x16t\x03\x02\x02" +
		"\x02\x18v\x03\x02\x02\x02\x1Ax\x03\x02\x02\x02\x1C\x1D\x05\x04\x03\x02" +
		"\x1D\x1E\x07\x02\x02\x03\x1E\x03\x03\x02\x02\x02\x1F \x07\x03\x02\x02" +
		" !\x07\x19\x02\x02!#\x07\x04\x02\x02\"$\x05\x06\x04\x02#\"\x03\x02\x02" +
		"\x02$%\x03\x02\x02\x02%#\x03\x02\x02\x02%&\x03\x02\x02\x02&\'\x03\x02" +
		"\x02\x02\'(\x07\x05\x02\x02(\x05\x03\x02\x02\x02)*\x07\x06\x02\x02*+\x07" +
		"\x19\x02\x02+/\x07\x04\x02\x02,.\x05\b\x05\x02-,\x03\x02\x02\x02.1\x03" +
		"\x02\x02\x02/-\x03\x02\x02\x02/0\x03\x02\x02\x0203\x03\x02\x02\x021/\x03" +
		"\x02\x02\x0224\x05\n\x06\x0232\x03\x02\x02\x0245\x03\x02\x02\x0253\x03" +
		"\x02\x02\x0256\x03\x02\x02\x026:\x03\x02\x02\x0279\x05\f\x07\x0287\x03" +
		"\x02\x02\x029<\x03\x02\x02\x02:8\x03\x02\x02\x02:;\x03\x02\x02\x02;@\x03" +
		"\x02\x02\x02<:\x03\x02\x02\x02=?\x05\x0E\b\x02>=\x03\x02\x02\x02?B\x03" +
		"\x02\x02\x02@>\x03\x02\x02\x02@A\x03\x02\x02\x02AF\x03\x02\x02\x02B@\x03" +
		"\x02\x02\x02CE\x05\x10\t\x02DC\x03\x02\x02\x02EH\x03\x02\x02\x02FD\x03" +
		"\x02\x02\x02FG\x03\x02\x02\x02GI\x03\x02\x02\x02HF\x03\x02\x02\x02IJ\x07" +
		"\x05\x02\x02J\x07\x03\x02\x02\x02KL\x07\x07\x02\x02LM\x05\x1A\x0E\x02" +
		"M\t\x03\x02\x02\x02NO\x07\b\x02\x02OP\x05\x1A\x0E\x02P\v\x03\x02\x02\x02" +
		"QR\x07\t\x02\x02RS\x05\x12\n\x02S\r\x03\x02\x02\x02TU\x07\n\x02\x02UV" +
		"\x05\x12\n\x02V\x0F\x03\x02\x02\x02WX\x07\v\x02\x02XY\x07\f\x02\x02YZ" +
		"\x05\x12\n\x02Z\x11\x03\x02\x02\x02[\\\b\n\x01\x02\\]\x07\r\x02\x02]h" +
		"\x05\x12\n\x06^_\x07\x0E\x02\x02_`\x05\x12\n\x02`a\x07\x0F\x02\x02ah\x03" +
		"\x02\x02\x02bc\x05\x14\v\x02cd\x05\x16\f\x02de\x05\x14\v\x02eh\x03\x02" +
		"\x02\x02fh\x05\x14\v\x02g[\x03\x02\x02\x02g^\x03\x02\x02\x02gb\x03\x02" +
		"\x02\x02gf\x03\x02\x02\x02ho\x03\x02\x02\x02ij\f\x07\x02\x02jk\x05\x18" +
		"\r\x02kl\x05\x12\n\bln\x03\x02\x02\x02mi\x03\x02\x02\x02nq\x03\x02\x02" +
		"\x02om\x03\x02\x02\x02op\x03\x02\x02\x02p\x13\x03\x02\x02\x02qo\x03\x02" +
		"\x02\x02rs\t\x02\x02\x02s\x15\x03\x02\x02\x02tu\t\x03\x02\x02u\x17\x03" +
		"\x02\x02\x02vw\t\x04\x02\x02w\x19\x03\x02\x02\x02x}\x07\x19\x02\x02yz" +
		"\x07\x18\x02\x02z|\x07\x19\x02\x02{y\x03\x02\x02\x02|\x7F\x03\x02\x02" +
		"\x02}{\x03\x02\x02\x02}~\x03\x02\x02\x02~\x1B\x03\x02\x02\x02\x7F}\x03" +
		"\x02\x02\x02\v%/5:@Fgo}";
	public static __ATN: ATN;
	public static get _ATN(): ATN {
		if (!ReqSpecParser.__ATN) {
			ReqSpecParser.__ATN = new ATNDeserializer().deserialize(Utils.toCharArray(ReqSpecParser._serializedATN));
		}

		return ReqSpecParser.__ATN;
	}

}

export class SpecificationContext extends ParserRuleContext {
	public systemDecl(): SystemDeclContext {
		return this.getRuleContext(0, SystemDeclContext);
	}
	public EOF(): TerminalNode { return this.getToken(ReqSpecParser.EOF, 0); }
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return ReqSpecParser.RULE_specification; }
	// @Override
	public enterRule(listener: ReqSpecListener): void {
		if (listener.enterSpecification) {
			listener.enterSpecification(this);
		}
	}
	// @Override
	public exitRule(listener: ReqSpecListener): void {
		if (listener.exitSpecification) {
			listener.exitSpecification(this);
		}
	}
	// @Override
	public accept<Result>(visitor: ReqSpecVisitor<Result>): Result {
		if (visitor.visitSpecification) {
			return visitor.visitSpecification(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class SystemDeclContext extends ParserRuleContext {
	public ID(): TerminalNode { return this.getToken(ReqSpecParser.ID, 0); }
	public featureDecl(): FeatureDeclContext[];
	public featureDecl(i: number): FeatureDeclContext;
	public featureDecl(i?: number): FeatureDeclContext | FeatureDeclContext[] {
		if (i === undefined) {
			return this.getRuleContexts(FeatureDeclContext);
		} else {
			return this.getRuleContext(i, FeatureDeclContext);
		}
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return ReqSpecParser.RULE_systemDecl; }
	// @Override
	public enterRule(listener: ReqSpecListener): void {
		if (listener.enterSystemDecl) {
			listener.enterSystemDecl(this);
		}
	}
	// @Override
	public exitRule(listener: ReqSpecListener): void {
		if (listener.exitSystemDecl) {
			listener.exitSystemDecl(this);
		}
	}
	// @Override
	public accept<Result>(visitor: ReqSpecVisitor<Result>): Result {
		if (visitor.visitSystemDecl) {
			return visitor.visitSystemDecl(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class FeatureDeclContext extends ParserRuleContext {
	public ID(): TerminalNode { return this.getToken(ReqSpecParser.ID, 0); }
	public inputDecl(): InputDeclContext[];
	public inputDecl(i: number): InputDeclContext;
	public inputDecl(i?: number): InputDeclContext | InputDeclContext[] {
		if (i === undefined) {
			return this.getRuleContexts(InputDeclContext);
		} else {
			return this.getRuleContext(i, InputDeclContext);
		}
	}
	public outputDecl(): OutputDeclContext[];
	public outputDecl(i: number): OutputDeclContext;
	public outputDecl(i?: number): OutputDeclContext | OutputDeclContext[] {
		if (i === undefined) {
			return this.getRuleContexts(OutputDeclContext);
		} else {
			return this.getRuleContext(i, OutputDeclContext);
		}
	}
	public preconditionDecl(): PreconditionDeclContext[];
	public preconditionDecl(i: number): PreconditionDeclContext;
	public preconditionDecl(i?: number): PreconditionDeclContext | PreconditionDeclContext[] {
		if (i === undefined) {
			return this.getRuleContexts(PreconditionDeclContext);
		} else {
			return this.getRuleContext(i, PreconditionDeclContext);
		}
	}
	public postconditionDecl(): PostconditionDeclContext[];
	public postconditionDecl(i: number): PostconditionDeclContext;
	public postconditionDecl(i?: number): PostconditionDeclContext | PostconditionDeclContext[] {
		if (i === undefined) {
			return this.getRuleContexts(PostconditionDeclContext);
		} else {
			return this.getRuleContext(i, PostconditionDeclContext);
		}
	}
	public ruleDecl(): RuleDeclContext[];
	public ruleDecl(i: number): RuleDeclContext;
	public ruleDecl(i?: number): RuleDeclContext | RuleDeclContext[] {
		if (i === undefined) {
			return this.getRuleContexts(RuleDeclContext);
		} else {
			return this.getRuleContext(i, RuleDeclContext);
		}
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return ReqSpecParser.RULE_featureDecl; }
	// @Override
	public enterRule(listener: ReqSpecListener): void {
		if (listener.enterFeatureDecl) {
			listener.enterFeatureDecl(this);
		}
	}
	// @Override
	public exitRule(listener: ReqSpecListener): void {
		if (listener.exitFeatureDecl) {
			listener.exitFeatureDecl(this);
		}
	}
	// @Override
	public accept<Result>(visitor: ReqSpecVisitor<Result>): Result {
		if (visitor.visitFeatureDecl) {
			return visitor.visitFeatureDecl(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class InputDeclContext extends ParserRuleContext {
	public idList(): IdListContext {
		return this.getRuleContext(0, IdListContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return ReqSpecParser.RULE_inputDecl; }
	// @Override
	public enterRule(listener: ReqSpecListener): void {
		if (listener.enterInputDecl) {
			listener.enterInputDecl(this);
		}
	}
	// @Override
	public exitRule(listener: ReqSpecListener): void {
		if (listener.exitInputDecl) {
			listener.exitInputDecl(this);
		}
	}
	// @Override
	public accept<Result>(visitor: ReqSpecVisitor<Result>): Result {
		if (visitor.visitInputDecl) {
			return visitor.visitInputDecl(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class OutputDeclContext extends ParserRuleContext {
	public idList(): IdListContext {
		return this.getRuleContext(0, IdListContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return ReqSpecParser.RULE_outputDecl; }
	// @Override
	public enterRule(listener: ReqSpecListener): void {
		if (listener.enterOutputDecl) {
			listener.enterOutputDecl(this);
		}
	}
	// @Override
	public exitRule(listener: ReqSpecListener): void {
		if (listener.exitOutputDecl) {
			listener.exitOutputDecl(this);
		}
	}
	// @Override
	public accept<Result>(visitor: ReqSpecVisitor<Result>): Result {
		if (visitor.visitOutputDecl) {
			return visitor.visitOutputDecl(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class PreconditionDeclContext extends ParserRuleContext {
	public expr(): ExprContext {
		return this.getRuleContext(0, ExprContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return ReqSpecParser.RULE_preconditionDecl; }
	// @Override
	public enterRule(listener: ReqSpecListener): void {
		if (listener.enterPreconditionDecl) {
			listener.enterPreconditionDecl(this);
		}
	}
	// @Override
	public exitRule(listener: ReqSpecListener): void {
		if (listener.exitPreconditionDecl) {
			listener.exitPreconditionDecl(this);
		}
	}
	// @Override
	public accept<Result>(visitor: ReqSpecVisitor<Result>): Result {
		if (visitor.visitPreconditionDecl) {
			return visitor.visitPreconditionDecl(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class PostconditionDeclContext extends ParserRuleContext {
	public expr(): ExprContext {
		return this.getRuleContext(0, ExprContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return ReqSpecParser.RULE_postconditionDecl; }
	// @Override
	public enterRule(listener: ReqSpecListener): void {
		if (listener.enterPostconditionDecl) {
			listener.enterPostconditionDecl(this);
		}
	}
	// @Override
	public exitRule(listener: ReqSpecListener): void {
		if (listener.exitPostconditionDecl) {
			listener.exitPostconditionDecl(this);
		}
	}
	// @Override
	public accept<Result>(visitor: ReqSpecVisitor<Result>): Result {
		if (visitor.visitPostconditionDecl) {
			return visitor.visitPostconditionDecl(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class RuleDeclContext extends ParserRuleContext {
	public expr(): ExprContext {
		return this.getRuleContext(0, ExprContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return ReqSpecParser.RULE_ruleDecl; }
	// @Override
	public enterRule(listener: ReqSpecListener): void {
		if (listener.enterRuleDecl) {
			listener.enterRuleDecl(this);
		}
	}
	// @Override
	public exitRule(listener: ReqSpecListener): void {
		if (listener.exitRuleDecl) {
			listener.exitRuleDecl(this);
		}
	}
	// @Override
	public accept<Result>(visitor: ReqSpecVisitor<Result>): Result {
		if (visitor.visitRuleDecl) {
			return visitor.visitRuleDecl(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class ExprContext extends ParserRuleContext {
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return ReqSpecParser.RULE_expr; }
	public copyFrom(ctx: ExprContext): void {
		super.copyFrom(ctx);
	}
}
export class BinaryLogicalContext extends ExprContext {
	public expr(): ExprContext[];
	public expr(i: number): ExprContext;
	public expr(i?: number): ExprContext | ExprContext[] {
		if (i === undefined) {
			return this.getRuleContexts(ExprContext);
		} else {
			return this.getRuleContext(i, ExprContext);
		}
	}
	public logicalOp(): LogicalOpContext {
		return this.getRuleContext(0, LogicalOpContext);
	}
	constructor(ctx: ExprContext) {
		super(ctx.parent, ctx.invokingState);
		this.copyFrom(ctx);
	}
	// @Override
	public enterRule(listener: ReqSpecListener): void {
		if (listener.enterBinaryLogical) {
			listener.enterBinaryLogical(this);
		}
	}
	// @Override
	public exitRule(listener: ReqSpecListener): void {
		if (listener.exitBinaryLogical) {
			listener.exitBinaryLogical(this);
		}
	}
	// @Override
	public accept<Result>(visitor: ReqSpecVisitor<Result>): Result {
		if (visitor.visitBinaryLogical) {
			return visitor.visitBinaryLogical(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}
export class UnaryNotContext extends ExprContext {
	public expr(): ExprContext {
		return this.getRuleContext(0, ExprContext);
	}
	constructor(ctx: ExprContext) {
		super(ctx.parent, ctx.invokingState);
		this.copyFrom(ctx);
	}
	// @Override
	public enterRule(listener: ReqSpecListener): void {
		if (listener.enterUnaryNot) {
			listener.enterUnaryNot(this);
		}
	}
	// @Override
	public exitRule(listener: ReqSpecListener): void {
		if (listener.exitUnaryNot) {
			listener.exitUnaryNot(this);
		}
	}
	// @Override
	public accept<Result>(visitor: ReqSpecVisitor<Result>): Result {
		if (visitor.visitUnaryNot) {
			return visitor.visitUnaryNot(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}
export class ParensContext extends ExprContext {
	public expr(): ExprContext {
		return this.getRuleContext(0, ExprContext);
	}
	constructor(ctx: ExprContext) {
		super(ctx.parent, ctx.invokingState);
		this.copyFrom(ctx);
	}
	// @Override
	public enterRule(listener: ReqSpecListener): void {
		if (listener.enterParens) {
			listener.enterParens(this);
		}
	}
	// @Override
	public exitRule(listener: ReqSpecListener): void {
		if (listener.exitParens) {
			listener.exitParens(this);
		}
	}
	// @Override
	public accept<Result>(visitor: ReqSpecVisitor<Result>): Result {
		if (visitor.visitParens) {
			return visitor.visitParens(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}
export class ComparisonContext extends ExprContext {
	public atom(): AtomContext[];
	public atom(i: number): AtomContext;
	public atom(i?: number): AtomContext | AtomContext[] {
		if (i === undefined) {
			return this.getRuleContexts(AtomContext);
		} else {
			return this.getRuleContext(i, AtomContext);
		}
	}
	public operator(): OperatorContext {
		return this.getRuleContext(0, OperatorContext);
	}
	constructor(ctx: ExprContext) {
		super(ctx.parent, ctx.invokingState);
		this.copyFrom(ctx);
	}
	// @Override
	public enterRule(listener: ReqSpecListener): void {
		if (listener.enterComparison) {
			listener.enterComparison(this);
		}
	}
	// @Override
	public exitRule(listener: ReqSpecListener): void {
		if (listener.exitComparison) {
			listener.exitComparison(this);
		}
	}
	// @Override
	public accept<Result>(visitor: ReqSpecVisitor<Result>): Result {
		if (visitor.visitComparison) {
			return visitor.visitComparison(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}
export class AtomExprContext extends ExprContext {
	public atom(): AtomContext {
		return this.getRuleContext(0, AtomContext);
	}
	constructor(ctx: ExprContext) {
		super(ctx.parent, ctx.invokingState);
		this.copyFrom(ctx);
	}
	// @Override
	public enterRule(listener: ReqSpecListener): void {
		if (listener.enterAtomExpr) {
			listener.enterAtomExpr(this);
		}
	}
	// @Override
	public exitRule(listener: ReqSpecListener): void {
		if (listener.exitAtomExpr) {
			listener.exitAtomExpr(this);
		}
	}
	// @Override
	public accept<Result>(visitor: ReqSpecVisitor<Result>): Result {
		if (visitor.visitAtomExpr) {
			return visitor.visitAtomExpr(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class AtomContext extends ParserRuleContext {
	public ID(): TerminalNode | undefined { return this.tryGetToken(ReqSpecParser.ID, 0); }
	public NUMBER(): TerminalNode | undefined { return this.tryGetToken(ReqSpecParser.NUMBER, 0); }
	public STRING(): TerminalNode | undefined { return this.tryGetToken(ReqSpecParser.STRING, 0); }
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return ReqSpecParser.RULE_atom; }
	// @Override
	public enterRule(listener: ReqSpecListener): void {
		if (listener.enterAtom) {
			listener.enterAtom(this);
		}
	}
	// @Override
	public exitRule(listener: ReqSpecListener): void {
		if (listener.exitAtom) {
			listener.exitAtom(this);
		}
	}
	// @Override
	public accept<Result>(visitor: ReqSpecVisitor<Result>): Result {
		if (visitor.visitAtom) {
			return visitor.visitAtom(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class OperatorContext extends ParserRuleContext {
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return ReqSpecParser.RULE_operator; }
	// @Override
	public enterRule(listener: ReqSpecListener): void {
		if (listener.enterOperator) {
			listener.enterOperator(this);
		}
	}
	// @Override
	public exitRule(listener: ReqSpecListener): void {
		if (listener.exitOperator) {
			listener.exitOperator(this);
		}
	}
	// @Override
	public accept<Result>(visitor: ReqSpecVisitor<Result>): Result {
		if (visitor.visitOperator) {
			return visitor.visitOperator(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class LogicalOpContext extends ParserRuleContext {
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return ReqSpecParser.RULE_logicalOp; }
	// @Override
	public enterRule(listener: ReqSpecListener): void {
		if (listener.enterLogicalOp) {
			listener.enterLogicalOp(this);
		}
	}
	// @Override
	public exitRule(listener: ReqSpecListener): void {
		if (listener.exitLogicalOp) {
			listener.exitLogicalOp(this);
		}
	}
	// @Override
	public accept<Result>(visitor: ReqSpecVisitor<Result>): Result {
		if (visitor.visitLogicalOp) {
			return visitor.visitLogicalOp(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class IdListContext extends ParserRuleContext {
	public ID(): TerminalNode[];
	public ID(i: number): TerminalNode;
	public ID(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(ReqSpecParser.ID);
		} else {
			return this.getToken(ReqSpecParser.ID, i);
		}
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return ReqSpecParser.RULE_idList; }
	// @Override
	public enterRule(listener: ReqSpecListener): void {
		if (listener.enterIdList) {
			listener.enterIdList(this);
		}
	}
	// @Override
	public exitRule(listener: ReqSpecListener): void {
		if (listener.exitIdList) {
			listener.exitIdList(this);
		}
	}
	// @Override
	public accept<Result>(visitor: ReqSpecVisitor<Result>): Result {
		if (visitor.visitIdList) {
			return visitor.visitIdList(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


