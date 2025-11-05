var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  console.log('hello');
  const name = req.query.name;
  if (name) {
    res.json({ title: 'Hello! ' + name + ' By Express'});
  } else {
    res.json({ title: 'こんにちは Sayaka の Express!'});
  }
});

router.post('/', function(req, res, next) {
  try {
    if (req.body.name !== 'tanaka') {
      console.error('error');
    }
    res.status(200).json({ status: "ok" });
  } catch (e) {
    console.error('[Error Log]', e.message);
    res.status(400).json({ message: 'エラーが発生しました' });
  }
});

// ユーザー情報を更新するAPI (PUT)
router.put('/', function(req, res, next) {
  // 何か適当なエラー処理
  res.status(200).json({ status: "ok" });
});

module.exports = router;



var express = require('express');
var router = express.Router();

// ✅ GET（トップページ）
router.get('/', function (req, res, next) {
  console.log('🟢 [Access Log] GET / にアクセスされました');

  const name = req.query.name;
  console.debug('🟡 [Debug Log] name の値:', name);

  try {
    if (name) {
      res.json({ title: 'Hello! ' + name + ' By Express!' });
    } else {
      res.json({ title: 'こんにちは sayaka の Express!' });
    }
  } catch (error) {
    console.error('🔴 [Error Log] エラーが発生:', error.message);
    res.status(500).json({ message: 'サーバーでエラーが発生しました' });
  }
});

// ✅ POST（ユーザー登録などの例）
router.post('/', function (req, res, next) {
  console.log('🟢 [Access Log] POST / にアクセスされました');

  try {
    if (req.body.name === 'tanaka') {
      console.debug('🟡 [Debug Log] name が tanaka です');
    } else {
      throw new Error('名前が正しくありません');
    }

    res.status(200).json({ status: 'ok' });
  } catch (error) {
    console.error('🔴 [Error Log] POST処理でエラー:', error.message);
    res.status(400).json({ message: '不正なリクエストです' });
  }
});

// ✅ PUT（ユーザー情報の更新など）
router.put('/', function (req, res, next) {
  console.log('🟢 [Access Log] PUT / にアクセスされました');

  try {
    if (!req.body.id) {
      throw new Error('IDが指定されていません');
    }

    console.debug('🟡 [Debug Log] 更新対象のID:', req.body.id);
    res.status(200).json({ status: 'ok' });
  } catch (error) {
    console.error('🔴 [Error Log] PUT処理でエラー:', error.message);
    res.status(400).json({ message: '更新エラーが発生しました' });
  }
});

module.exports = router;


// ✅ POST（ユーザー登録などの例）
router.post('/', function (req, res, next) {
  console.log('🟢 [Access Log] POST / にアクセスされました');

  try {
    const { name } = req.body; // 入力を取得

    // 入力チェック（バリデーション）
    if (!name) {
      throw new Error('名前が入力されていません');
    }
    if (name !== 'tanaka') {
      throw new Error('名前が正しくありません');
    }

    console.debug('🟡 [Debug Log] name:', name);
    res.status(200).json({ status: 'ok' });
  } catch (error) {
    console.error('🔴 [Error Log] POST処理でエラー:', error.message);
    res.status(400).json({ message: error.message });
  }
});


// ✅ PUT（ユーザー情報更新などの例）
router.put('/', function (req, res, next) {
  console.log('🟢 [Access Log] PUT / にアクセスされました');

  try {
    const { id } = req.body;

    // 入力チェック（バリデーション）
    if (!id) {
      throw new Error('IDが指定されていません');
    }

    console.debug('🟡 [Debug Log] 更新対象のID:', id);
    res.status(200).json({ status: 'ok' });
  } catch (error) {
    console.error('🔴 [Error Log] PUT処理でエラー:', error.message);
    res.status(400).json({ message: error.message });
  }
});


