const jbang = require('@jbangdev/jbang');
const DEFAULT_VERSION = '1.5.2';   // last version published with the ':all' classifier
const karate = {};
karate.version = DEFAULT_VERSION;
karate.config = {};
karate.jvm = {args:''};
karate.executable = function () {
	let prefix = karate.config.dir ? '-Dkarate.config.dir=' + karate.config.dir + ' '  : '';
	let parts = karate.version.split('.');
	// karate moved from the com.intuit.karate groupId to io.karatelabs at 1.5.0
	let groupId = (Number(parts[0]) < 1 || parts[0] === '1' && Number(parts[1]) < 5) ? 'com.intuit.karate' : 'io.karatelabs';
	return prefix + groupId + ':karate-core:' + karate.version + ':all';
};
karate.exec = function (args) {
	if (karate.version === 'LATEST' || karate.version === 'RELEASE') {
		throw new Error("karate.version = '" + karate.version + "' cannot be resolved: Maven Central has no ':all' fat-jar for Karate after 1.5.2 (from 2.0.0 it ships only as a GitHub release asset), so LATEST and RELEASE always fail. Set karate.version to a specific version, e.g. '1.5.2'.");
	}
	args = (!args ? '' : args + ' ') + process.argv.slice(2).join(' ');
	process.env['KARATE_META'] = 'npm:' + process.env.npm_package_version;
	jbang.exec(karate.jvm.args + ' ' + karate.executable() + ' ' + args);
};
module.exports = karate;
