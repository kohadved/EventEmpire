const Html = require('html-webpack-plugin')
module.exports = {
 entry:'./src/index.jsx',
 resolve:{extensions:['.jsx','.js']},
 module:{rules:[
 {test:/\.jsx$/,loader:'esbuild-loader',options:{loader:'jsx',jsx:'automatic'}},
 {test:/\.css$/,use:['style-loader','css-loader']},
 {test:/\.woff2?$/,type:'asset/resource'}
 ]},
 plugins:[new Html({template:'./index.html'})],
 devServer:{host:'127.0.0.1',port:3000},
 output:{clean:true}
}
